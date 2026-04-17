import 'server-only';

const dictionaries = {
  en: () => import('../messages/en.json').then((module) => module.default),
  el: () => import('../messages/el.json').then((module) => module.default),
};

export const getDictionary = async (locale: 'en' | 'el') => {
  return dictionaries[locale] ? dictionaries[locale]() : dictionaries.en();
};
