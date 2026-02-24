// import { colors } from './colors';
import {color} from './colors';
import {fonts} from './fonts';
export * from './routes';
export * from './theme';

let selectedColor = 'primary';
const colors = selectedColor == 'primary' ? color.primary : color.secondary;
export {colors, fonts};
