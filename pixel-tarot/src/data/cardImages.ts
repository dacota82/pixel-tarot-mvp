import type { ImageSourcePropType } from 'react-native';

/**
 * Local Major Arcana artwork generated for this MVP.
 * Keys match TarotCard.image / TarotCard.id.
 */
export const CARD_IMAGES: Record<string, ImageSourcePropType> = {
  'the-fool': require('../../assets/cards/the-fool.jpg'),
  'the-magician': require('../../assets/cards/the-magician.jpg'),
  'the-high-priestess': require('../../assets/cards/the-high-priestess.jpg'),
  'the-empress': require('../../assets/cards/the-empress.jpg'),
  'the-chariot': require('../../assets/cards/the-chariot.jpg'),
  strength: require('../../assets/cards/strength.jpg'),
  'the-hermit': require('../../assets/cards/the-hermit.jpg'),
  'the-star': require('../../assets/cards/the-star.jpg'),
};

export function getCardImageSource(
  imageKey: string,
): ImageSourcePropType | undefined {
  return CARD_IMAGES[imageKey];
}
