
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e56fd0876 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import e05b89ee8 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/base/pages/admin/all/FormCss.js';
import e0cbe8979 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/base/pages/admin/all/GlobalCss.js';
import e43eec49d from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/base/pages/admin/all/Layout.js';
import e54883be2 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/base/pages/admin/all/Meta.js';
import e50e3577c from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/base/pages/admin/all/TailwindCss.js';
import e416fc592 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e2ce8caa3 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import e2f23b671 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/checkout/pages/admin/all/ShippingSettingMenu.js';
import e53b1048e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CmsMenuGroup.js';
import e7be6743e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CopyRight.js';
import e3c80fba2 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Logo.js';
import e5699422b from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Navigation.js';
import e6127671e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Notification.js';
import e5381a71d from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/QuickLinks.js';
import e3a340b62 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/SearchBox.js';
import e4e272431 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Survey.js';
import e76780313 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Version.js';
import e04569019 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cod/pages/admin/orderEdit/CaptureButton.js';
import e52301918 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import e4b3f0c76 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e74d9df3f from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Activities.js';
import e3e9b6bf8 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/AddTrackingButton.js';
import e2dbdb4c0 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CancelButton.js';
import e08faa512 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Customer.js';
import e257dd2e1 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CustomerNotes.js';
import e781feb3e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Items.js';
import e5f25129e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Layout.js';
import e6c8fe9a7 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/MarkDeliveredButton.js';
import e2010fd11 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/PageHeading.js';
import e39a71a04 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Payment.js';
import e7cae7afe from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/ShipButton.js';
import e7762839a from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Status.js';
import e54cbde63 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/TrackingButton.js';
import e79536149 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/paypal/pages/admin/orderEdit/PaypalCaptureButton.js';
import e6920cc2f from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import e05106d5e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e4a6376d9 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e294ff800 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e67da30fe from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import e4fded789 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeCaptureButton.js';
import e050daafd from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeRefundButton.js';
import e51746459 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/tax/pages/admin/all/TaxSettingMenu.js';
import e6203f9b1 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/extensions/sample/dist/pages/admin/all/Hello.js';
import e281f9e5a from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/components/CollectionProductsSetting.js';
import e5077e91a from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/components/TextBlockSetting.js';
import e15549945 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/components/BasicMenuSetting.js';
import e5a2d2c97 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/components/BannerSetting.js';
import e221633bd from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/cms/components/SlideshowSetting.js';
Area.defaultProps.components = {
  header: {
    e56fd0876: {
      id: 'e56fd0876',
      sortOrder: 50,
      component: { default: e56fd0876 }
    },
    e3c80fba2: {
      id: 'e3c80fba2',
      sortOrder: 10,
      component: { default: e3c80fba2 }
    },
    e3a340b62: {
      id: 'e3a340b62',
      sortOrder: 20,
      component: { default: e3a340b62 }
    }
  },
  head: {
    e05b89ee8: {
      id: 'e05b89ee8',
      sortOrder: 5,
      component: { default: e05b89ee8 }
    },
    e0cbe8979: {
      id: 'e0cbe8979',
      sortOrder: 5,
      component: { default: e0cbe8979 }
    },
    e54883be2: {
      id: 'e54883be2',
      sortOrder: 5,
      component: { default: e54883be2 }
    },
    e50e3577c: {
      id: 'e50e3577c',
      sortOrder: 1,
      component: { default: e50e3577c }
    }
  },
  body: {
    e43eec49d: {
      id: 'e43eec49d',
      sortOrder: 10,
      component: { default: e43eec49d }
    },
    e6127671e: {
      id: 'e6127671e',
      sortOrder: 10,
      component: { default: e6127671e }
    }
  },
  adminMenu: {
    e416fc592: {
      id: 'e416fc592',
      sortOrder: 20,
      component: { default: e416fc592 }
    },
    e53b1048e: {
      id: 'e53b1048e',
      sortOrder: 60,
      component: { default: e53b1048e }
    },
    e5381a71d: {
      id: 'e5381a71d',
      sortOrder: 10,
      component: { default: e5381a71d }
    },
    e52301918: {
      id: 'e52301918',
      sortOrder: 40,
      component: { default: e52301918 }
    },
    e4b3f0c76: {
      id: 'e4b3f0c76',
      sortOrder: 30,
      component: { default: e4b3f0c76 }
    },
    e6920cc2f: {
      id: 'e6920cc2f',
      sortOrder: 50,
      component: { default: e6920cc2f }
    },
    e294ff800: {
      id: 'e294ff800',
      sortOrder: 500,
      component: { default: e294ff800 }
    }
  },
  quickLinks: {
    e2ce8caa3: {
      id: 'e2ce8caa3',
      sortOrder: 20,
      component: { default: e2ce8caa3 }
    },
    e05106d5e: {
      id: 'e05106d5e',
      sortOrder: 30,
      component: { default: e05106d5e }
    }
  },
  settingPageMenu: {
    e2f23b671: {
      id: 'e2f23b671',
      sortOrder: 15,
      component: { default: e2f23b671 }
    },
    e4a6376d9: {
      id: 'e4a6376d9',
      sortOrder: 10,
      component: { default: e4a6376d9 }
    },
    e67da30fe: {
      id: 'e67da30fe',
      sortOrder: 5,
      component: { default: e67da30fe }
    },
    e51746459: {
      id: 'e51746459',
      sortOrder: 20,
      component: { default: e51746459 }
    }
  },
  footerLeft: {
    e7be6743e: {
      id: 'e7be6743e',
      sortOrder: 10,
      component: { default: e7be6743e }
    },
    e76780313: {
      id: 'e76780313',
      sortOrder: 20,
      component: { default: e76780313 }
    }
  },
  adminNavigation: {
    e5699422b: {
      id: 'e5699422b',
      sortOrder: 10,
      component: { default: e5699422b }
    }
  },
  content: {
    e4e272431: {
      id: 'e4e272431',
      sortOrder: 999,
      component: { default: e4e272431 }
    },
    e5f25129e: {
      id: 'e5f25129e',
      sortOrder: 10,
      component: { default: e5f25129e }
    },
    e2010fd11: {
      id: 'e2010fd11',
      sortOrder: 5,
      component: { default: e2010fd11 }
    },
    e6203f9b1: {
      id: 'e6203f9b1',
      sortOrder: 0,
      component: { default: e6203f9b1 }
    }
  },
  orderPaymentActions: {
    e04569019: {
      id: 'e04569019',
      sortOrder: 10,
      component: { default: e04569019 }
    },
    e79536149: {
      id: 'e79536149',
      sortOrder: 10,
      component: { default: e79536149 }
    },
    e4fded789: {
      id: 'e4fded789',
      sortOrder: 10,
      component: { default: e4fded789 }
    },
    e050daafd: {
      id: 'e050daafd',
      sortOrder: 10,
      component: { default: e050daafd }
    }
  },
  leftSide: {
    e74d9df3f: {
      id: 'e74d9df3f',
      sortOrder: 30,
      component: { default: e74d9df3f }
    },
    e781feb3e: {
      id: 'e781feb3e',
      sortOrder: 10,
      component: { default: e781feb3e }
    },
    e39a71a04: {
      id: 'e39a71a04',
      sortOrder: 20,
      component: { default: e39a71a04 }
    }
  },
  order_actions: {
    e3e9b6bf8: {
      id: 'e3e9b6bf8',
      sortOrder: 5,
      component: { default: e3e9b6bf8 }
    },
    e6c8fe9a7: {
      id: 'e6c8fe9a7',
      sortOrder: 10,
      component: { default: e6c8fe9a7 }
    },
    e7cae7afe: {
      id: 'e7cae7afe',
      sortOrder: 10,
      component: { default: e7cae7afe }
    },
    e54cbde63: {
      id: 'e54cbde63',
      sortOrder: 15,
      component: { default: e54cbde63 }
    }
  },
  pageHeadingRight: {
    e2dbdb4c0: {
      id: 'e2dbdb4c0',
      sortOrder: 35,
      component: { default: e2dbdb4c0 }
    }
  },
  rightSide: {
    e08faa512: {
      id: 'e08faa512',
      sortOrder: 15,
      component: { default: e08faa512 }
    },
    e257dd2e1: {
      id: 'e257dd2e1',
      sortOrder: 10,
      component: { default: e257dd2e1 }
    }
  },
  pageHeadingLeft: {
    e7762839a: {
      id: 'e7762839a',
      sortOrder: 200,
      component: { default: e7762839a }
    }
  },
  '*': {
    e281f9e5a: {
      id: 'e281f9e5a',
      sortOrder: 0,
      component: { default: e281f9e5a }
    },
    e5077e91a: {
      id: 'e5077e91a',
      sortOrder: 0,
      component: { default: e5077e91a }
    },
    e15549945: {
      id: 'e15549945',
      sortOrder: 0,
      component: { default: e15549945 }
    },
    e5a2d2c97: {
      id: 'e5a2d2c97',
      sortOrder: 0,
      component: { default: e5a2d2c97 }
    },
    e221633bd: {
      id: 'e221633bd',
      sortOrder: 0,
      component: { default: e221633bd }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateAdmin, null),
        document.getElementById('app')
      );