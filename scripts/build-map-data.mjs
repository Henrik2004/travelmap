#!/usr/bin/env node
/**
 * Generates self-hosted SVG world map geometry and country metadata
 * for the Nextcloud "travelmap" app using Natural Earth (world-atlas) data.
 *
 * Output: js/world-data.js (no runtime dependencies, Nextcloud CSP-safe)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import * as topojson from 'topojson-client';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Complete list of 195 UN countries (193 member states + 2 observer states: VA, PS)
// plus popular travel territories (un: false).
// Format: [alpha2, numericId, continent, un, de, en, lon, lat, tinyMarker]
const COUNTRY_CATALOG = [
  // === EUROPE (EU) ===
  ['AL', '008', 'EU', true, 'Albanien', 'Albania', 20.17, 41.15, false],
  ['AD', '020', 'EU', true, 'Andorra', 'Andorra', 1.52, 42.51, true],
  ['AT', '040', 'EU', true, 'Österreich', 'Austria', 14.55, 47.52, false],
  ['BY', '112', 'EU', true, 'Belarus', 'Belarus', 27.95, 53.71, false],
  ['BE', '056', 'EU', true, 'Belgien', 'Belgium', 4.47, 50.50, false],
  ['BA', '070', 'EU', true, 'Bosnien und Herzegowina', 'Bosnia and Herzegovina', 17.68, 43.92, false],
  ['BG', '100', 'EU', true, 'Bulgarien', 'Bulgaria', 25.49, 42.73, false],
  ['HR', '191', 'EU', true, 'Kroatien', 'Croatia', 15.20, 45.10, false],
  ['CY', '196', 'EU', true, 'Zypern', 'Cyprus', 33.43, 35.13, true],
  ['CZ', '203', 'EU', true, 'Tschechien', 'Czechia', 15.47, 49.82, false],
  ['DK', '208', 'EU', true, 'Dänemark', 'Denmark', 9.50, 56.26, false],
  ['EE', '233', 'EU', true, 'Estland', 'Estonia', 25.01, 58.60, false],
  ['FI', '246', 'EU', true, 'Finnland', 'Finland', 25.75, 61.92, false],
  ['FR', '250', 'EU', true, 'Frankreich', 'France', 2.21, 46.23, false],
  ['DE', '276', 'EU', true, 'Deutschland', 'Germany', 10.45, 51.17, false],
  ['GR', '300', 'EU', true, 'Griechenland', 'Greece', 21.82, 39.07, false],
  ['HU', '348', 'EU', true, 'Ungarn', 'Hungary', 19.50, 47.16, false],
  ['IS', '352', 'EU', true, 'Island', 'Iceland', -19.02, 64.96, false],
  ['IE', '372', 'EU', true, 'Irland', 'Ireland', -8.24, 53.41, false],
  ['IT', '380', 'EU', true, 'Italien', 'Italy', 12.57, 41.87, false],
  ['LV', '428', 'EU', true, 'Lettland', 'Latvia', 24.60, 56.88, false],
  ['LI', '438', 'EU', true, 'Liechtenstein', 'Liechtenstein', 9.56, 47.17, true],
  ['LT', '440', 'EU', true, 'Litauen', 'Lithuania', 23.88, 55.17, false],
  ['LU', '442', 'EU', true, 'Luxemburg', 'Luxembourg', 6.13, 49.82, true],
  ['MT', '470', 'EU', true, 'Malta', 'Malta', 14.38, 35.94, true],
  ['MD', '498', 'EU', true, 'Moldau', 'Moldova', 28.37, 47.41, false],
  ['MC', '492', 'EU', true, 'Monaco', 'Monaco', 7.42, 43.74, true],
  ['ME', '499', 'EU', true, 'Montenegro', 'Montenegro', 19.37, 42.71, false],
  ['NL', '528', 'EU', true, 'Niederlande', 'Netherlands', 5.29, 52.13, false],
  ['MK', '807', 'EU', true, 'Nordmazedonien', 'North Macedonia', 21.75, 41.61, false],
  ['NO', '578', 'EU', true, 'Norwegen', 'Norway', 8.47, 60.47, false],
  ['PL', '616', 'EU', true, 'Polen', 'Poland', 19.15, 51.92, false],
  ['PT', '620', 'EU', true, 'Portugal', 'Portugal', -8.22, 39.40, false],
  ['RO', '642', 'EU', true, 'Rumänien', 'Romania', 24.97, 45.94, false],
  ['RU', '643', 'EU', true, 'Russland', 'Russia', 105.32, 61.52, false],
  ['SM', '674', 'EU', true, 'San Marino', 'San Marino', 12.46, 43.94, true],
  ['RS', '688', 'EU', true, 'Serbien', 'Serbia', 21.01, 44.02, false],
  ['SK', '703', 'EU', true, 'Slowakei', 'Slovakia', 19.70, 48.67, false],
  ['SI', '705', 'EU', true, 'Slowenien', 'Slovenia', 14.99, 46.15, false],
  ['ES', '724', 'EU', true, 'Spanien', 'Spain', -3.75, 40.46, false],
  ['SE', '752', 'EU', true, 'Schweden', 'Sweden', 18.64, 60.13, false],
  ['CH', '756', 'EU', true, 'Schweiz', 'Switzerland', 8.23, 46.82, false],
  ['UA', '804', 'EU', true, 'Ukraine', 'Ukraine', 31.17, 48.38, false],
  ['GB', '826', 'EU', true, 'Vereinigtes Königreich', 'United Kingdom', -3.44, 55.38, false],
  ['VA', '336', 'EU', true, 'Vatikanstadt', 'Vatican City', 12.45, 41.90, true],
  // European territories
  ['XK', 'XKX', 'EU', false, 'Kosovo', 'Kosovo', 20.90, 42.60, false],
  ['FO', '234', 'EU', false, 'Färöer', 'Faroe Islands', -6.91, 61.89, true],
  ['GI', '292', 'EU', false, 'Gibraltar', 'Gibraltar', -5.35, 36.14, true],

  // === ASIA (AS) ===
  ['AF', '004', 'AS', true, 'Afghanistan', 'Afghanistan', 67.71, 33.94, false],
  ['AM', '051', 'AS', true, 'Armenien', 'Armenia', 45.04, 40.07, false],
  ['AZ', '031', 'AS', true, 'Aserbaidschan', 'Azerbaijan', 47.58, 40.14, false],
  ['BH', '048', 'AS', true, 'Bahrain', 'Bahrain', 50.56, 26.07, true],
  ['BD', '050', 'AS', true, 'Bangladesch', 'Bangladesh', 90.36, 23.68, false],
  ['BT', '064', 'AS', true, 'Bhutan', 'Bhutan', 90.43, 27.51, false],
  ['BN', '096', 'AS', true, 'Brunei', 'Brunei', 114.73, 4.54, true],
  ['KH', '116', 'AS', true, 'Kambodscha', 'Cambodia', 104.99, 12.57, false],
  ['CN', '156', 'AS', true, 'China', 'China', 104.20, 35.86, false],
  ['GE', '268', 'AS', true, 'Georgien', 'Georgia', 43.36, 42.32, false],
  ['IN', '356', 'AS', true, 'Indien', 'India', 78.96, 20.59, false],
  ['ID', '360', 'AS', true, 'Indonesien', 'Indonesia', 113.92, -0.79, false],
  ['IR', '364', 'AS', true, 'Iran', 'Iran', 53.69, 32.43, false],
  ['IQ', '368', 'AS', true, 'Irak', 'Iraq', 43.68, 33.22, false],
  ['IL', '376', 'AS', true, 'Israel', 'Israel', 34.85, 31.05, false],
  ['JP', '392', 'AS', true, 'Japan', 'Japan', 138.25, 36.20, false],
  ['JO', '400', 'AS', true, 'Jordanien', 'Jordan', 36.24, 30.59, false],
  ['KZ', '398', 'AS', true, 'Kasachstan', 'Kazakhstan', 66.92, 48.02, false],
  ['KW', '414', 'AS', true, 'Kuwait', 'Kuwait', 47.48, 29.31, true],
  ['KG', '417', 'AS', true, 'Kirgisistan', 'Kyrgyzstan', 74.77, 41.20, false],
  ['LA', '418', 'AS', true, 'Laos', 'Laos', 102.50, 19.86, false],
  ['LB', '422', 'AS', true, 'Libanon', 'Lebanon', 35.86, 33.85, true],
  ['MY', '458', 'AS', true, 'Malaysia', 'Malaysia', 101.98, 4.21, false],
  ['MV', '462', 'AS', true, 'Malediven', 'Maldives', 73.22, 3.20, true],
  ['MN', '496', 'AS', true, 'Mongolei', 'Mongolia', 103.85, 46.86, false],
  ['MM', '104', 'AS', true, 'Myanmar', 'Myanmar', 95.96, 21.92, false],
  ['NP', '524', 'AS', true, 'Nepal', 'Nepal', 84.12, 28.39, false],
  ['KP', '408', 'AS', true, 'Nordkorea', 'North Korea', 127.51, 40.34, false],
  ['OM', '512', 'AS', true, 'Oman', 'Oman', 55.98, 21.47, false],
  ['PK', '586', 'AS', true, 'Pakistan', 'Pakistan', 69.35, 30.38, false],
  ['PS', '275', 'AS', true, 'Palästina', 'Palestine', 35.23, 31.95, true],
  ['PH', '608', 'AS', true, 'Philippinen', 'Philippines', 121.77, 12.88, false],
  ['QA', '634', 'AS', true, 'Katar', 'Qatar', 51.18, 25.35, true],
  ['SA', '682', 'AS', true, 'Saudi-Arabien', 'Saudi Arabia', 45.08, 23.89, false],
  ['SG', '702', 'AS', true, 'Singapur', 'Singapore', 103.82, 1.35, true],
  ['KR', '410', 'AS', true, 'Südkorea', 'South Korea', 127.77, 35.91, false],
  ['LK', '144', 'AS', true, 'Sri Lanka', 'Sri Lanka', 80.77, 7.87, false],
  ['SY', '760', 'AS', true, 'Syrien', 'Syria', 38.99, 34.80, false],
  ['TJ', '762', 'AS', true, 'Tadschikistan', 'Tajikistan', 71.28, 38.86, false],
  ['TH', '764', 'AS', true, 'Thailand', 'Thailand', 100.99, 15.87, false],
  ['TL', '626', 'AS', true, 'Timor-Leste', 'Timor-Leste', 125.73, -8.87, true],
  ['TR', '792', 'AS', true, 'Türkei', 'Turkey', 35.24, 38.96, false],
  ['TM', '795', 'AS', true, 'Turkmenistan', 'Turkmenistan', 59.56, 38.97, false],
  ['AE', '784', 'AS', true, 'Vereinigte Arabische Emirate', 'United Arab Emirates', 53.85, 23.42, false],
  ['UZ', '860', 'AS', true, 'Usbekistan', 'Uzbekistan', 64.59, 41.38, false],
  ['VN', '704', 'AS', true, 'Vietnam', 'Vietnam', 108.28, 14.06, false],
  ['YE', '887', 'AS', true, 'Jemen', 'Yemen', 48.52, 15.55, false],
  // Asian territories
  ['TW', '158', 'AS', false, 'Taiwan', 'Taiwan', 120.96, 23.70, false],
  ['HK', '344', 'AS', false, 'Hongkong', 'Hong Kong', 114.17, 22.32, true],
  ['MO', '446', 'AS', false, 'Macau', 'Macao', 113.54, 22.20, true],

  // === AFRICA (AF) ===
  ['DZ', '012', 'AF', true, 'Algerien', 'Algeria', 1.66, 28.03, false],
  ['AO', '024', 'AF', true, 'Angola', 'Angola', 17.87, -11.20, false],
  ['BJ', '204', 'AF', true, 'Benin', 'Benin', 2.32, 9.31, false],
  ['BW', '072', 'AF', true, 'Botswana', 'Botswana', 24.68, -22.33, false],
  ['BF', '854', 'AF', true, 'Burkina Faso', 'Burkina Faso', -1.56, 12.24, false],
  ['BI', '108', 'AF', true, 'Burundi', 'Burundi', 29.92, -3.37, false],
  ['CV', '132', 'AF', true, 'Cabo Verde', 'Cabo Verde', -23.61, 15.12, true],
  ['CM', '120', 'AF', true, 'Kamerun', 'Cameroon', 12.35, 7.37, false],
  ['CF', '140', 'AF', true, 'Zentralafrikanische Republik', 'Central African Republic', 20.94, 6.61, false],
  ['TD', '148', 'AF', true, 'Tschad', 'Chad', 18.73, 15.45, false],
  ['KM', '174', 'AF', true, 'Komoren', 'Comoros', 43.33, -11.65, true],
  ['CG', '178', 'AF', true, 'Republik Kongo', 'Republic of the Congo', 15.83, -0.23, false],
  ['CD', '180', 'AF', true, 'Demokratische Republik Kongo', 'DR Congo', 21.76, -4.04, false],
  ['CI', '384', 'AF', true, 'Côte d’Ivoire', 'Côte d’Ivoire', -5.55, 7.54, false],
  ['DJ', '262', 'AF', true, 'Dschibuti', 'Djibouti', 42.59, 11.83, true],
  ['EG', '818', 'AF', true, 'Ägypten', 'Egypt', 30.80, 26.82, false],
  ['GQ', '226', 'AF', true, 'Äquatorialguinea', 'Equatorial Guinea', 10.27, 1.65, false],
  ['ER', '232', 'AF', true, 'Eritrea', 'Eritrea', 39.78, 15.18, false],
  ['SZ', '748', 'AF', true, 'Eswatini', 'Eswatini', 31.47, -26.52, true],
  ['ET', '231', 'AF', true, 'Äthiopien', 'Ethiopia', 40.49, 9.15, false],
  ['GA', '266', 'AF', true, 'Gabun', 'Gabon', 11.61, -0.80, false],
  ['GM', '270', 'AF', true, 'Gambia', 'Gambia', -15.31, 13.44, true],
  ['GH', '288', 'AF', true, 'Ghana', 'Ghana', -1.02, 7.95, false],
  ['GN', '324', 'AF', true, 'Guinea', 'Guinea', -9.70, 9.95, false],
  ['GW', '624', 'AF', true, 'Guinea-Bissau', 'Guinea-Bissau', -15.18, 11.80, false],
  ['KE', '404', 'AF', true, 'Kenia', 'Kenya', 37.91, -0.02, false],
  ['LS', '426', 'AF', true, 'Lesotho', 'Lesotho', 28.23, -29.61, false],
  ['LR', '430', 'AF', true, 'Liberia', 'Liberia', -9.43, 6.43, false],
  ['LY', '434', 'AF', true, 'Libyen', 'Libya', 17.23, 26.34, false],
  ['MG', '450', 'AF', true, 'Madagaskar', 'Madagascar', 46.87, -18.77, false],
  ['MW', '454', 'AF', true, 'Malawi', 'Malawi', 34.30, -13.25, false],
  ['ML', '466', 'AF', true, 'Mali', 'Mali', -3.99, 17.57, false],
  ['MR', '478', 'AF', true, 'Mauretanien', 'Mauritania', -10.94, 21.01, false],
  ['MU', '480', 'AF', true, 'Mauritius', 'Mauritius', 57.55, -20.35, true],
  ['MA', '504', 'AF', true, 'Marokko', 'Morocco', -7.09, 31.79, false],
  ['MZ', '508', 'AF', true, 'Mosambik', 'Mozambique', 35.53, -18.67, false],
  ['NA', '516', 'AF', true, 'Namibia', 'Namibia', 18.49, -22.96, false],
  ['NE', '562', 'AF', true, 'Niger', 'Niger', 8.08, 17.61, false],
  ['NG', '566', 'AF', true, 'Nigeria', 'Nigeria', 8.68, 9.08, false],
  ['RW', '646', 'AF', true, 'Ruanda', 'Rwanda', 29.87, -1.94, false],
  ['ST', '678', 'AF', true, 'São Tomé und Príncipe', 'São Tomé and Príncipe', 6.61, 0.19, true],
  ['SN', '686', 'AF', true, 'Senegal', 'Senegal', -14.45, 14.50, false],
  ['SC', '690', 'AF', true, 'Seychellen', 'Seychelles', 55.49, -4.68, true],
  ['SL', '694', 'AF', true, 'Sierra Leone', 'Sierra Leone', -11.78, 8.46, false],
  ['SO', '706', 'AF', true, 'Somalia', 'Somalia', 46.20, 5.15, false],
  ['ZA', '710', 'AF', true, 'Südafrika', 'South Africa', 22.94, -30.56, false],
  ['SS', '728', 'AF', true, 'Südsudan', 'South Sudan', 31.31, 6.88, false],
  ['SD', '729', 'AF', true, 'Sudan', 'Sudan', 30.22, 12.86, false],
  ['TZ', '834', 'AF', true, 'Tansania', 'Tanzania', 34.89, -6.37, false],
  ['TG', '768', 'AF', true, 'Togo', 'Togo', 0.82, 8.62, false],
  ['TN', '788', 'AF', true, 'Tunesien', 'Tunisia', 9.54, 33.89, false],
  ['UG', '800', 'AF', true, 'Uganda', 'Uganda', 32.29, 1.37, false],
  ['ZM', '894', 'AF', true, 'Sambia', 'Zambia', 27.85, -13.13, false],
  ['ZW', '716', 'AF', true, 'Simbabwe', 'Zimbabwe', 29.15, -19.02, false],
  // African territories
  ['EH', '732', 'AF', false, 'Westsahara', 'Western Sahara', -12.89, 24.22, false],
  ['RE', '638', 'AF', false, 'Réunion', 'Réunion', 55.54, -21.12, true],

  // === NORTH AMERICA (NA) ===
  ['AG', '028', 'NA', true, 'Antigua und Barbuda', 'Antigua and Barbuda', -61.80, 17.06, true],
  ['BS', '044', 'NA', true, 'Bahamas', 'Bahamas', -77.40, 25.03, true],
  ['BB', '052', 'NA', true, 'Barbados', 'Barbados', -59.54, 13.19, true],
  ['BZ', '084', 'NA', true, 'Belize', 'Belize', -88.50, 17.19, false],
  ['CA', '124', 'NA', true, 'Kanada', 'Canada', -106.35, 56.13, false],
  ['CR', '188', 'NA', true, 'Costa Rica', 'Costa Rica', -83.75, 9.75, false],
  ['CU', '192', 'NA', true, 'Kuba', 'Cuba', -77.78, 21.52, false],
  ['DM', '212', 'NA', true, 'Dominica', 'Dominica', -61.37, 15.41, true],
  ['DO', '214', 'NA', true, 'Dominikanische Republik', 'Dominican Republic', -70.16, 18.74, false],
  ['SV', '222', 'NA', true, 'El Salvador', 'El Salvador', -88.90, 13.79, false],
  ['GD', '308', 'NA', true, 'Grenada', 'Grenada', -61.68, 12.12, true],
  ['GT', '320', 'NA', true, 'Guatemala', 'Guatemala', -90.23, 15.78, false],
  ['HT', '332', 'NA', true, 'Haiti', 'Haiti', -72.29, 18.97, false],
  ['HN', '340', 'NA', true, 'Honduras', 'Honduras', -86.24, 15.20, false],
  ['JM', '388', 'NA', true, 'Jamaika', 'Jamaica', -77.30, 18.11, true],
  ['MX', '484', 'NA', true, 'Mexiko', 'Mexico', -102.55, 23.63, false],
  ['NI', '558', 'NA', true, 'Nicaragua', 'Nicaragua', -85.21, 12.87, false],
  ['PA', '591', 'NA', true, 'Panama', 'Panama', -80.78, 8.54, false],
  ['KN', '659', 'NA', true, 'St. Kitts und Nevis', 'Saint Kitts and Nevis', -62.78, 17.36, true],
  ['LC', '662', 'NA', true, 'St. Lucia', 'Saint Lucia', -60.98, 13.91, true],
  ['VC', '670', 'NA', true, 'St. Vincent und die Grenadinen', 'Saint Vincent and the Grenadines', -61.29, 12.98, true],
  ['TT', '780', 'NA', true, 'Trinidad und Tobago', 'Trinidad and Tobago', -61.22, 10.69, true],
  ['US', '840', 'NA', true, 'Vereinigte Staaten', 'United States', -95.71, 37.09, false],
  // North American territories
  ['GL', '304', 'NA', false, 'Grönland', 'Greenland', -42.60, 71.71, false],
  ['PR', '630', 'NA', false, 'Puerto Rico', 'Puerto Rico', -66.59, 18.22, true],
  ['AW', '533', 'NA', false, 'Aruba', 'Aruba', -69.97, 12.52, true],
  ['CW', '531', 'NA', false, 'Curaçao', 'Curaçao', -68.99, 12.17, true],
  ['BM', '060', 'NA', false, 'Bermuda', 'Bermuda', -64.75, 32.31, true],
  ['KY', '136', 'NA', false, 'Kaimaninseln', 'Cayman Islands', -81.25, 19.31, true],

  // === SOUTH AMERICA (SA) ===
  ['AR', '032', 'SA', true, 'Argentinien', 'Argentina', -63.62, -38.42, false],
  ['BO', '068', 'SA', true, 'Bolivien', 'Bolivia', -63.59, -16.29, false],
  ['BR', '076', 'SA', true, 'Brasilien', 'Brazil', -51.93, -14.24, false],
  ['CL', '152', 'SA', true, 'Chile', 'Chile', -71.54, -35.68, false],
  ['CO', '170', 'SA', true, 'Kolumbien', 'Colombia', -74.30, 4.57, false],
  ['EC', '218', 'SA', true, 'Ecuador', 'Ecuador', -78.18, -1.83, false],
  ['GY', '328', 'SA', true, 'Guyana', 'Guyana', -58.93, 4.86, false],
  ['PY', '600', 'SA', true, 'Paraguay', 'Paraguay', -58.44, -23.44, false],
  ['PE', '604', 'SA', true, 'Peru', 'Peru', -75.02, -9.19, false],
  ['SR', '740', 'SA', true, 'Suriname', 'Suriname', -56.03, 3.92, false],
  ['UY', '858', 'SA', true, 'Uruguay', 'Uruguay', -55.77, -32.52, false],
  ['VE', '862', 'SA', true, 'Venezuela', 'Venezuela', -66.59, 6.42, false],
  // South American territories
  ['FK', '238', 'SA', false, 'Falklandinseln', 'Falkland Islands', -59.52, -51.80, true],
  ['GF', '254', 'SA', false, 'Französisch-Guayana', 'French Guiana', -53.13, 3.93, false],

  // === OCEANIA (OC) ===
  ['AU', '036', 'OC', true, 'Australien', 'Australia', 133.78, -25.27, false],
  ['FJ', '242', 'OC', true, 'Fidschi', 'Fiji', 179.41, -16.58, true],
  ['KI', '296', 'OC', true, 'Kiribati', 'Kiribati', -168.73, -3.37, true],
  ['MH', '584', 'OC', true, 'Marshallinseln', 'Marshall Islands', 171.18, 7.13, true],
  ['FM', '583', 'OC', true, 'Mikronesien', 'Micronesia', 150.55, 7.43, true],
  ['NR', '520', 'OC', true, 'Nauru', 'Nauru', 166.93, -0.52, true],
  ['NZ', '554', 'OC', true, 'Neuseeland', 'New Zealand', 174.89, -40.90, false],
  ['PW', '585', 'OC', true, 'Palau', 'Palau', 134.58, 7.51, true],
  ['PG', '598', 'OC', true, 'Papua-Neuguinea', 'Papua New Guinea', 143.96, -6.31, false],
  ['WS', '882', 'OC', true, 'Samoa', 'Samoa', -172.10, -13.76, true],
  ['SB', '090', 'OC', true, 'Salomonen', 'Solomon Islands', 160.16, -9.65, true],
  ['TO', '776', 'OC', true, 'Tonga', 'Tonga', -175.20, -21.18, true],
  ['TV', '798', 'OC', true, 'Tuvalu', 'Tuvalu', 177.65, -7.11, true],
  ['VU', '548', 'OC', true, 'Vanuatu', 'Vanuatu', 166.96, -15.38, true],
  // Oceania territories
  ['NC', '540', 'OC', false, 'Neukaledonien', 'New Caledonia', 165.62, -20.90, true],
  ['PF', '258', 'OC', false, 'Französisch-Polynesien', 'French Polynesia', -149.41, -17.68, true],
  ['CK', '184', 'OC', false, 'Cookinseln', 'Cook Islands', -159.78, -21.24, true],
  ['GU', '316', 'OC', false, 'Guam', 'Guam', 144.79, 13.44, true],

  // === ANTARCTICA (AN) ===
  ['AQ', '010', 'AN', false, 'Antarktis', 'Antarctica', 0.0, -78.0, false],
];

// Validate catalog uniqueness and UN count
const seenCodes = new Set();
let unCount = 0;
for (const entry of COUNTRY_CATALOG) {
  const [code, , , un] = entry;
  if (seenCodes.has(code)) {
    throw new Error(`Duplicate ISO code in catalog: ${code}`);
  }
  seenCodes.add(code);
  if (un) unCount++;
}
if (unCount !== 195) {
  throw new Error(`Expected 195 UN countries, found ${unCount}`);
}

// Load Natural Earth 110m (primary lightweight polygons) and 50m (for smaller countries missing in 110m)
const topo110 = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'node_modules/world-atlas/countries-110m.json'), 'utf8'),
);
const topo50 = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'node_modules/world-atlas/countries-50m.json'), 'utf8'),
);

const features110 = topojson.feature(topo110, topo110.objects.countries).features;
const features50 = topojson.feature(topo50, topo50.objects.countries).features;

// Map numeric IDs (and special names like Kosovo) to GeoJSON features
function indexFeatures(features) {
  const byId = new Map();
  for (const f of features) {
    let key = f.id ? String(f.id).padStart(3, '0') : null;
    const name = f.properties?.name || '';
    if (!key && name === 'Kosovo') key = 'XKX';
    if (!key && name === 'N. Cyprus') key = '196'; // Merge with Cyprus visually
    if (!key && name === 'Somaliland') key = '706'; // Merge with Somalia visually
    if (!key) continue;

    if (!byId.has(key)) {
      byId.set(key, [f]);
    } else {
      byId.get(key).push(f);
    }
  }
  return byId;
}

const map110 = indexFeatures(features110);
const map50 = indexFeatures(features50);

// Fit projection cleanly into 1000x520 SVG viewBox
const WIDTH = 1000;
const HEIGHT = 520;
const projection = geoNaturalEarth1()
  .scale(182)
  .translate([WIDTH / 2, HEIGHT / 2 + 24]);

const pathGen = geoPath(projection);

function roundPathNumbers(d) {
  if (!d) return '';
  return d.replace(/-?\d+\.\d+/g, (match) => {
    const rounded = Math.round(Number(match) * 10) / 10;
    return String(rounded);
  });
}

function buildPathForFeatureList(featureList) {
  const parts = [];
  for (const f of featureList) {
    const raw = pathGen(f);
    if (raw) {
      parts.push(roundPathNumbers(raw));
    }
  }
  return parts.join('');
}

const countries = [];
let polygonCount = 0;
let markerCount = 0;

for (const [code, numId, continent, un, de, en, lon, lat, tinyMarker] of COUNTRY_CATALOG) {
  // Prefer 110m for smooth compact paths; fall back to 50m for smaller countries absent from 110m
  let feats = map110.get(numId);
  if (!feats) {
    feats = map50.get(numId);
  }
  let svgPath = feats ? buildPathForFeatureList(feats) : '';

  // Note: French Guiana is part of France's MultiPolygon in 110m; keep its own marker if no separate polygon
  const projectedPoint = projection([lon, lat]);
  const pt = projectedPoint
    ? [Math.round(projectedPoint[0] * 10) / 10, Math.round(projectedPoint[1] * 10) / 10]
    : null;

  const needsMarker = Boolean(tinyMarker || !svgPath);
  if (svgPath) polygonCount++;
  if (needsMarker) markerCount++;

  const item = {
    code,
    continent,
    un,
    de,
    en,
  };
  if (svgPath) {
    item.path = svgPath;
  }
  if (needsMarker && pt) {
    item.marker = pt;
  }
  countries.push(item);
}

// Continent viewport presets [x, y, width, height] for smooth zoom-to-continent
const CONTINENT_VIEWS = {
  WORLD: { viewBox: [0, 0, WIDTH, HEIGHT], de: 'Welt', en: 'World' },
  EU: { viewBox: [420, 48, 200, 145], de: 'Europa', en: 'Europe' },
  AS: { viewBox: [555, 85, 345, 245], de: 'Asien', en: 'Asia' },
  AF: { viewBox: [415, 175, 220, 235], de: 'Afrika', en: 'Africa' },
  NA: { viewBox: [85, 35, 340, 245], de: 'Nordamerika', en: 'North America' },
  SA: { viewBox: [220, 250, 200, 215], de: 'Südamerika', en: 'South America' },
  OC: { viewBox: [715, 260, 265, 200], de: 'Ozeanien', en: 'Oceania' },
  AN: { viewBox: [140, 405, 720, 115], de: 'Antarktis', en: 'Antarctica' },
};

const outputPayload = {
  width: WIDTH,
  height: HEIGHT,
  unTotal: unCount,
  continents: CONTINENT_VIEWS,
  countries,
};

const jsContent = `/* Auto-generated by scripts/build-map-data.mjs from Natural Earth (Public Domain) */
(function (root) {
  'use strict';
  var ns = root.TravelMap || (root.TravelMap = {});
  ns.WORLD_DATA = ${JSON.stringify(outputPayload)};
})(typeof window !== 'undefined' ? window : globalThis);
`;

const outPath = path.join(rootDir, 'js', 'world-data.js');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, jsContent, 'utf8');

// Also generate matching PHP ISO code allowlist so backend & frontend never drift
const phpCodes = countries.map((c) => `        '${c.code}' => true,`).join('\n');
const phpCatalog = `<?php
declare(strict_types=1);

namespace OCA\\TravelMap\\Service;

/**
 * Auto-generated by scripts/build-map-data.mjs.
 * Authoritative ISO 3166-1 alpha-2 allowlist matching js/world-data.js.
 */
final class CountryCatalog {
    /** @var array<string, bool> */
    private const VALID_CODES = [
${phpCodes}
    ];

    public static function isValidCode(string $code): bool {
        return isset(self::VALID_CODES[$code]);
    }
}
`;
const phpOutPath = path.join(rootDir, 'lib', 'Service', 'CountryCatalog.php');
fs.mkdirSync(path.dirname(phpOutPath), { recursive: true });
fs.writeFileSync(phpOutPath, phpCatalog, 'utf8');

const sizeKb = (Buffer.byteLength(jsContent, 'utf8') / 1024).toFixed(1);
console.log(
  `Generated ${outPath} & ${phpOutPath}: ${countries.length} countries (${unCount} UN), ${polygonCount} polygons, ${markerCount} markers (${sizeKb} KB)`,
);
