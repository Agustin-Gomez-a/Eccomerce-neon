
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
import e15a01bad from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/Collection.js';
import e252210a0 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/ProductEditForm.js';
import e58e3e209 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/VariantGroup.js';
import e7fd8636a from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Attributes.js';
import e485d8225 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/General.js';
import e14cd004f from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Inventory.js';
import e21ec88d7 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Media.js';
import e1628a446 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/PageHeading.js';
import e401a6670 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Seo.js';
import e2fb241cd from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Shipping.js';
import e168d6811 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Status.js';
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
import e52301918 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import e4b3f0c76 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e6920cc2f from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import e05106d5e from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e4a6376d9 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e294ff800 from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e67da30fe from 'file:///C:/Users/ChelitoX/Documents/GitHub/mi-tienda/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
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
  rightSide: {
    e15a01bad: {
      id: 'e15a01bad',
      sortOrder: 15,
      component: { default: e15a01bad }
    },
    e7fd8636a: {
      id: 'e7fd8636a',
      sortOrder: 30,
      component: { default: e7fd8636a }
    },
    e14cd004f: {
      id: 'e14cd004f',
      sortOrder: 15,
      component: { default: e14cd004f }
    },
    e2fb241cd: {
      id: 'e2fb241cd',
      sortOrder: 15,
      component: { default: e2fb241cd }
    },
    e168d6811: {
      id: 'e168d6811',
      sortOrder: 10,
      component: { default: e168d6811 }
    }
  },
  content: {
    e252210a0: {
      id: 'e252210a0',
      sortOrder: 10,
      component: { default: e252210a0 }
    },
    e1628a446: {
      id: 'e1628a446',
      sortOrder: 5,
      component: { default: e1628a446 }
    },
    e4e272431: {
      id: 'e4e272431',
      sortOrder: 999,
      component: { default: e4e272431 }
    },
    e6203f9b1: {
      id: 'e6203f9b1',
      sortOrder: 0,
      component: { default: e6203f9b1 }
    }
  },
  leftSide: {
    e58e3e209: {
      id: 'e58e3e209',
      sortOrder: 70,
      component: { default: e58e3e209 }
    },
    e485d8225: {
      id: 'e485d8225',
      sortOrder: 10,
      component: { default: e485d8225 }
    },
    e21ec88d7: {
      id: 'e21ec88d7',
      sortOrder: 15,
      component: { default: e21ec88d7 }
    },
    e401a6670: {
      id: 'e401a6670',
      sortOrder: 60,
      component: { default: e401a6670 }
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