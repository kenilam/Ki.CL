const HEADER = `Accept-Language: fr-CH, fr;q=0.9, de;q=0.7`;

const LOCALE = `new Intl.Locale('zh-TW').maximize().script; // 'Hant'
new Intl.Locale('zh-Hant').maximize().script; // 'Hant'`;

export { HEADER, LOCALE };
