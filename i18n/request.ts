import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {

  const locale = await requestLocale;

  console.log(locale);

  return {
    locale: locale ?? 'en',
    messages: (
      await import(`../messages/${locale ?? 'en'}.json`)
    ).default
  };
});