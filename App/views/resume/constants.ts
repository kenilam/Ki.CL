/**
 * Route segment for this view.
 *
 * Kept in a leaf module, with no imports at runtime, so the navigation can
 * link here without importing `./index`, which would bring the route with it.
 */
const PATH = 'resume';

/** Root of every class and custom property in this view. */
const CLASS_NAME = 'kicl--views--resume';

const ENTRY_ID = 'kicl-resume-entry';

/** The exported master PDF's name in the static bucket, kept for good. */
const OBJECT = `${PATH}/keni-lam-resume.pdf`;

/**
 * Where the site serves it: the API streams the bucket at `/assets/static`.
 * It is not in `App/public`, so the file and the address in it are in no
 * commit and no image.
 */
const FILE = `/assets/static/${OBJECT}`;

/**
 * Where the contact line looks for a phone number, in local storage. Nothing
 * on the site writes it. The export does, for the PDFs sent with an
 * application, so the number is in no commit and no bundle.
 */
const PHONE_KEY = 'kicl-resume-phone';

/** The mark behind each row: the employer's two letters, or About's web shape for the earlier work. */
const MOMENTS = {
  apple: 'apple',
  earlier: 'web',
  ebay: 'ebay',
  indeed: 'indeed',
  rakuten: 'rakuten',
  retail: 'apple',
  tesla: 'tesla',
} as const;

// A tailored version's segment, matched against its `slug`.
const PARAM = 'slug';

export { CLASS_NAME, ENTRY_ID, FILE, MOMENTS, OBJECT, PARAM, PATH, PHONE_KEY };
