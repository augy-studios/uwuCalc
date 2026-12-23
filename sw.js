// Bump on every deploy that changes anything this worker serves. The browser
// only sees an update when this file changes byte for byte, so a version left
// alone is an update prompt nobody ever sees.
const VERSION = 'v23';
const CACHE_NAME = `uwucalc-${VERSION}`;
const STATIC_ASSETS = [
  '/',
  '/css/liquid-glass.css',
  '/css/global.css',
  '/js/registry.js',
  '/js/icons.js',
  '/js/ui.js',
  '/js/theme.js',
  '/js/update-bar.js',
  '/js/copy.js',
  '/js/script.js',
  '/js/search.js',
  '/js/history.js',
  '/js/favourites.js',
  '/js/home.js',
  '/js/calc-page.js',
  '/js/basic-calculator.js',
  '/js/glass.js',
  '/js/glass-blobs.js',
  '/js/glass-page.js',
  '/engines/financial.js',
  '/engines/fitness.js',
  '/engines/math.js',
  '/engines/other.js',
  '/engines/usa.js',
  '/engines/sg.js',
  '/manifest.json',
  '/UWC-main.png',
  '/UWC-192.png',
  '/UWC-512.png',
  // Calculator pages
  '/mortgage',
  '/loan',
  '/auto-loan',
  '/interest',
  '/payment',
  '/retirement',
  '/amortization',
  '/investment',
  '/currency',
  '/inflation',
  '/finance',
  '/mortgage-payoff',
  '/income-tax',
  '/compound-interest',
  '/salary',
  '/401k',
  '/interest-rate',
  '/sales-tax',
  '/house-affordability',
  '/savings',
  '/rent',
  '/marriage-tax',
  '/estate-tax',
  '/pension',
  '/social-security',
  '/annuity',
  '/annuity-payout',
  '/credit-card',
  '/credit-card-payoff',
  '/debt-payoff',
  '/debt-consolidation',
  '/repayment',
  '/student-loan',
  '/college-cost',
  '/simple-interest',
  '/cd',
  '/bond',
  '/mutual-fund',
  '/roth-ira',
  '/ira',
  '/rmd',
  '/vat',
  '/cash-back',
  '/auto-lease',
  '/depreciation',
  '/average-return',
  '/margin',
  '/discount',
  '/business-loan',
  '/debt-to-income',
  '/real-estate',
  '/take-home-paycheck',
  '/personal-loan',
  '/boat-loan',
  '/lease',
  '/refinance',
  '/budget',
  '/rental-property',
  '/irr',
  '/roi',
  '/apr',
  '/fha-loan',
  '/va-mortgage',
  '/home-equity-loan',
  '/heloc',
  '/down-payment',
  '/rent-vs-buy',
  '/payback-period',
  '/present-value',
  '/future-value',
  '/commission',
  '/mortgage-uk',
  '/canadian-mortgage',
  '/mortgage-amortization',
  '/percent-off',
  '/bmi',
  '/calorie',
  '/body-fat',
  '/bmr',
  '/macro',
  '/ideal-weight',
  '/pregnancy',
  '/pregnancy-weight-gain',
  '/pregnancy-conception',
  '/due-date',
  '/pace',
  '/army-body-fat',
  '/carbohydrate',
  '/lean-body-mass',
  '/healthy-weight',
  '/calories-burned',
  '/one-rep-max',
  '/target-heart-rate',
  '/protein',
  '/fat-intake',
  '/tdee',
  '/ovulation',
  '/conception',
  '/period',
  '/gfr',
  '/body-type',
  '/body-surface-area',
  '/bac',
  '/anorexic-bmi',
  '/weight-watcher-points',
  '/overweight',
  '/scientific',
  '/fraction',
  '/percentage',
  '/triangle',
  '/volume',
  '/standard-deviation',
  '/random-number',
  '/number-sequence',
  '/percent-error',
  '/exponent',
  '/binary',
  '/hex',
  '/half-life',
  '/quadratic',
  '/slope',
  '/log',
  '/area',
  '/sample-size',
  '/probability',
  '/statistics',
  '/mean-median-mode',
  '/permutation-combination',
  '/z-score',
  '/confidence-interval',
  '/ratio',
  '/distance',
  '/circle',
  '/surface-area',
  '/pythagorean',
  '/right-triangle',
  '/root',
  '/lcm',
  '/gcf',
  '/factor',
  '/rounding',
  '/matrix',
  '/scientific-notation',
  '/big-number',
  '/prime-factorization',
  '/common-factor',
  '/basic',
  '/long-division',
  '/average',
  '/p-value',
  '/age',
  '/date',
  '/time',
  '/hours',
  '/gpa',
  '/grade',
  '/height',
  '/concrete',
  '/ip-subnet',
  '/bra-size',
  '/password',
  '/dice',
  '/conversion',
  '/fuel-cost',
  '/voltage-drop',
  '/btu',
  '/square-footage',
  '/time-card',
  '/time-zone',
  '/love',
  '/gdp',
  '/gas-mileage',
  '/horsepower',
  '/engine-horsepower',
  '/stair',
  '/resistor',
  '/ohms-law',
  '/electricity',
  '/shoe-size',
  '/tip',
  '/mileage',
  '/density',
  '/mass',
  '/weight-calc',
  '/speed',
  '/molarity',
  '/molecular-weight',
  '/roman-numeral',
  '/golf-handicap',
  '/sleep',
  '/tire-size',
  '/roofing',
  '/tile',
  '/mulch',
  '/gravel',
  '/wind-chill',
  '/heat-index',
  '/dew-point',
  '/bandwidth',
  '/base64',
  '/url-encode',
  '/time-duration',
  '/day-counter',
  '/day-of-week',
  // Singapore
  '/sg-income-tax',
  '/cpf',
  '/srs',
  '/gst',
  '/sg-take-home-pay',
  '/hdb-loan',
  '/cpf-life',
  '/bsd',
  '/ippt'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS.map(url => new Request(url, {
          cache: 'reload'
        })))
        .catch(() => {
          // If bulk cache fails, cache them individually, ignoring failures
          return Promise.allSettled(
            STATIC_ASSETS.map(url =>
              cache.add(new Request(url, {
                cache: 'reload'
              })).catch(() => {})
            )
          );
        });
    })
  );
  // No skipWaiting() here. A new worker installs and then waits until
  // somebody presses Reload in the update bar (js/update-bar.js).
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
        .filter((name) => name !== CACHE_NAME)
        .map((name) => caches.delete(name))
      );
    })
  );
  // No clients.claim() here either: claiming on activation would do silently
  // what the update bar exists to ask about.
});

self.addEventListener('message', (event) => {
  const type = typeof event.data === 'string' ? event.data : event.data?.type;

  // The only place either of these is ever called.
  if (type === 'skip-waiting') {
    event.waitUntil(self.skipWaiting().then(() => self.clients.claim()));
  }
});

self.addEventListener('fetch', (event) => {
  // Skip non-GET and chrome-extension requests
  if (event.request.method !== 'GET' || event.request.url.startsWith('chrome-extension')) return;

  event.respondWith(
    // Only this worker's own cache. A newer worker waiting to be accepted has
    // its own, and the old one must keep serving the old version until then.
    caches.match(event.request, { cacheName: CACHE_NAME }).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request.clone())
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type === 'opaque') {
            return networkResponse;
          }
          const cloned = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, cloned));
          return networkResponse;
        })
        .catch(() => {
          // Offline fallback
          if ((event.request.headers.get('accept') || '').includes('text/html')) {
            return caches.match('/', { cacheName: CACHE_NAME });
          }
        });
    })
  );
});