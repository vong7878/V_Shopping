const GAS_ORDER_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyM-7EnVvsVj6tBpo4Kcc__bZ7kLlVfEKKov7lW4gzWl6fXcFxzoqwpFZ3OT47cjSrQ/exec';

const STORE_WHATSAPP_DIGITS = '8562096944959';

const STORE_CONTACT = {
  ownerName: 'Von Dl',
  handle: '@Von7878',
  phone: '+84 94 3782971',
  whatsapp: '+8562096944959',
  email: 'Saisathomevongvilay@gmail.com'
};

const ADMIN_PIN = '99922246';
const CUSTOM_PRODUCTS_KEY = 'vs_custom_products';
const PAYMENT_CHANNELS_KEY = 'vs_payment_channels_v2';
const PROMO_CLAIMS_KEY = 'vs_promo_claims_v1';
const DEVICE_ID_KEY = 'vs_device_uuid_v1';

// ປ່ຽນຄ່ານີ້ເມື່ອມີໂປໂມຊັ່ນໃໝ່ ເພື່ອໃຫ້ລູກຄ້າກັບມາໃຊ້ສິດ 10% ໄດ້ອີກຄັ້ງ
let ACTIVE_PROMO_CAMPAIGN_ID = 'SAVE10_2026_12';
const PROMO_CODE = 'SAVE10';
const PROMO_DISCOUNT_RATE = 0.10;

let isAdmin = sessionStorage.getItem('vs_admin_mode') === '1';
let editingProductId = null;
let editingPayChannelId = null;
let selectedCheckoutChannelId = null;
let activeProductId = null;

const DEFAULT_PAYMENT_CHANNELS = [
  {
    id: 'pay-qr-1',
    type: 'qr',
    name: 'BCEL One QR Code',
    account: '2001212663151',
    holder: 'SAISATHONE VONGVILAY',
    qrUrl: 'https://drive.google.com/file/d/1W0tUo4JVqIdeGpKdNbkRJZpJR08ZUby5/view?usp=drive_link',
    note: 'ສະແກນ QR Code ແລ້ວແຄັບໜ້າຈໍໃບບິນສົ່ງໃນ WhatsApp'
  },
  {
    id: 'pay-wallet-1',
    type: 'wallet',
    name: 'Mastercard & Credit Card Wallet',
    account: '+8562096944959',
    holder: 'Von Dl (@Von7878)',
    qrUrl: '',
    note: 'ຮອງຮັບບັດ Mastercard / ບັດເຄຣດິດ (Credit Card) — ກົດສັ່ງຊື້ແລ້ວສົ່ງບິນໃນ WhatsApp ເພື່ອຮັບລິ້ງ/ຄຳແນະນຳຊຳລະບັດ'
  }
];

const PRODUCTS = [];

const UI = {
  lo: {
    topbar: '✨ ສົ່ງໄວທົ່ວປະເທດ • ໃຊ້ໂຄ້ດ SAVE10 ຫຼຸດທັນທີ 10% (1 ຄັ້ງ/ຜູ້ໃຊ້/ໂປໂມຊັ່ນ) • WhatsApp: +8562096944959',
    brandSub: 'ຮ້ານຄ້າອອນລາຍນ໌ຄົບວົງຈອນ',
    adminLogin: '🔒 Admin',
    adminLogout: '🔓 Admin (ອອກ)',
    addProdBtn: 'ໂພດສິນຄ້າ',
    addPayChannelBtn: 'QR & ບັດ/ກະເປົາ',
    editProdBtn: 'ແກ້ໄຂ',
    delProdBtn: 'ລົບ',
    syncProdBtn: 'Sync',
    ordersBtn: 'ປະຫວັດບິນ',
    cartBtn: 'ກະຕ່າ',
    heroPill: 'ຊຸດສິນຄ້າຄຸນນະພາບຄັດສັນພິເສດ',
    heroTitle: 'ຊື້ເຄື່ອງອອນລາຍນ໌ງ່າຍ ວ່ອງໄວ ແລະ ໝັ້ນໃຈໄດ້',
    heroDesc: 'ເລືອກຊົມສິນຄ້າອຸປະກອນເອເລັກໂທຣນິກ, ເຄື່ອງໃຊ້ໃນເຮືອນ ແລະ ອຸປະກອນເສີມ ພ້ອມເລືອກບໍລິສັດຂົນສົ່ງ, ຊຳລະຜ່ານ QR / Mastercard & Credit Card ແລະ ສົ່ງບິນ.',
    heroShopCta: 'ເລືອກຊື້ສິນຄ້າ',
    heroPromoCta: 'ໃຊ້ໂຄ້ດ SAVE10',
    stat1: 'ສິນຄ້າຄັດສັນຄຸນນະພາບ',
    stat2: 'ຮັບສັ່ງຊື້ຕະຫຼອດ 24 ຊົ່ວໂມງ',
    stat3: 'ສ່ວນຫຼຸດ 10% (1 ຄັ້ງ/ໂປໂມຊັ່ນ)',
    stat4: 'WhatsApp ແຈ້ງເຕືອນຮ້ານ',
    cats: { all: 'ທັງໝົດ', electronics: 'ເອເລັກໂທຣນິກ', accessories: 'ອຸປະກອນເສີມ', home: 'ເຄື່ອງໃຊ້ໃນເຮືອນ' },
    searchPlaceholder: 'ຄົ້ນຫາຊື່ສິນຄ້າ ຫຼື ລາຍລະອຽດ...',
    sortFeatured: 'ແນະນຳ',
    sortPriceAsc: 'ລາຄາ: ຕ່ຳໄປສູງ',
    sortPriceDesc: 'ລາຄາ: ສູງໄປຕ່ຳ',
    sortRating: 'ຄະແນນສູງສຸດ',
    addToCart: 'ເພີ່ມໃສ່ກະຕ່າ',
    buyNow: 'ຊື້ທັນທີ',
    quickView: 'ເປີດໜ້າສິນຄ້າ',
    backToCatalog: '← ກັບໄປໜ້າສິນຄ້າ',
    relatedProductsTitle: 'ສິນຄ້າທີ່ກ່ຽວຂ້ອງໃນໝວດດຽວກັນ',
    specCategoryLabel: 'ໝວດໝູ່',
    specCodeLabel: 'ລະຫັດສິນຄ້າ',
    specStatusLabel: 'ສະຖານະ',
    specStatusVal: 'ພ້ອມສັ່ງຊື້ / ສົ່ງທົ່ວປະເທດ',
    specRatingLabel: 'ຄະແນນລູກຄ້າ',
    productNotFound: 'ບໍ່ພົບໜ້າສິນຄ້ານີ້ ຫຼື ສິນຄ້າອາດຖືກລົບອອກແລ້ວ.',
    emptyProducts: 'ບໍ່ພົບສິນຄ້າທີ່ກົງກັບການຄົ້ນຫາ.',
    cartTitle: 'ກະຕ່າສິນຄ້າຂອງທ່ານ',
    emptyCart: 'ຍັງບໍ່ມີສິນຄ້າໃນກະຕ່າ.',
    applyPromo: 'ນຳໃຊ້',
    promoRuleNote: 'SAVE10 (-10%): ໃຊ້ໄດ້ 1 ຄັ້ງຕໍ່ຜູ້ໃຊ້ (ຈຳຊື່, ເບີໂທ, ເຄື່ອງ, ບັນຊີ Google ແລະ IP) ຈົນກວ່າຈະມີໂປໂມຊັ່ນໃໝ່.',
    subtotal: 'ຍອດລວມສິນຄ້າ',
    discount: 'ສ່ວນຫຼຸດ',
    shipping: 'ຄ່າຈັດສົ່ງ',
    freeShipping: 'ຟຣີ',
    total: 'ຍອດຊຳລະທັງໝົດ',
    checkoutBtn: 'ດຳເນີນການສັ່ງຊື້',
    addProdModalTitle: 'ໂພດສິນຄ້າໃໝ່ເຂົ້າຮ້ານ',
    editProdModalTitle: 'ແກ້ໄຂຂໍ້ມູນສິນຄ້າ',
    lblProdName: 'ຊື່ສິນຄ້າ',
    lblProdPrice: 'ລາຄາ (LAK)',
    lblProdCategory: 'ໝວດໝູ່',
    lblProdBadge: 'ປ້າຍ (ເຊັ່ນ NEW, HOT)',
    lblProdRating: 'ຄະແນນດາວ (★)',
    lblProdImg: 'ລິ້ງຮູບພາບ (Google Drive ຫຼື URL)',
    lblProdDesc: 'ລາຍລະອຽດສິນຄ້າ',
    saveProdBtn: 'ບັນທຶກສິນຄ້າ',
    clearCustomProdBtn: 'ລ້າງສິນຄ້າທີ່ໂພດເອງ',
    adminPayPanelTitle: 'ຈັດການ QR Code ແລະ Mastercard & Credit Card (ສະແດງໃຫ້ລູກຄ້າຊຳລະ)',
    adminPayAddBtn: 'ເພີ່ມ QR / ບັດ',
    payChannelAddTitle: 'ເພີ່ມຊ່ອງທາງ QR Code / Mastercard & Credit Card',
    payChannelEditTitle: 'ແກ້ໄຂຊ່ອງທາງຊຳລະເງິນ',
    lblPayChannelType: 'ປະເພດຊ່ອງທາງ',
    optPayTypeQr: 'QR Code ທະນາຄານ / ການໂອນ',
    optPayTypeWallet: 'Mastercard & Credit Card / ກະເປົາອອນໄລນ໌',
    lblPayChannelName: 'ຊື່ຊ່ອງທາງ (ເຊັ່ນ BCEL QR, Mastercard & Credit Card)',
    lblPayChannelAccount: 'ເລກບັນຊີ / ໝາຍເລກບັດຫຼືກະເປົາ / ເບີ',
    lblPayChannelHolder: 'ຊື່ເຈົ້າຂອງບັນຊີ / ບັດ',
    lblPayChannelQrUrl: 'ລິ້ງຮູບ QR Code (Google Drive ຫຼື URL)',
    lblPayChannelQrFile: 'ຫຼື ເລືອກໄຟລ໌ຮູບ QR Code ຈາກເຄື່ອງ',
    lblPayChannelNote: 'ຄຳແນະນຳໃຫ້ລູກຄ້າ',
    savePayChannelBtn: 'ບັນທຶກຊ່ອງທາງຊຳລະ',
    checkoutTitle: 'ຢືນຢັນຂໍ້ມູນການສັ່ງຊື້',
    lblName: 'ຊື່ ແລະ ນາມສະກຸນ',
    lblPhone: 'ເບີໂທລະສັບຕິດຕໍ່',
    lblGoogleEmail: 'ບັນຊີ Google / Gmail (ຖ້າມີ — ໃຊ້ຜູກສິດໂປໂມຊັ່ນ 10%)',
    lblCourier: 'ບໍລິສັດຂົນສົ່ງ',
    lblAddress: 'ທີ່ຢູ່ຈັດສົ່ງ',
    lblPayment: 'ວິທີຊຳລະເງິນ',
    payCod: 'ຈ່າຍປາຍທາງ (COD)',
    payBank: 'ໂອນຜ່ານທະນາຄານ / QR Code',
    payWallet: 'Mastercard & Credit Card (ບັດມັສເຕີກາດ / ເຄຣດິດກາດ)',
    checkoutCourierLabel: 'ບໍລິສັດຂົນສົ່ງທີ່ເລືອກ',
    confirmOrderBtn: 'ຢືນຢັນສັ່ງຊື້ ແລະ ສົ່ງບິນ',
    ordersModalTitle: 'ປະຫວັດການສັ່ງຊື້',
    noOrders: 'ຍັງບໍ່ມີປະຫວັດການສັ່ງຊື້.',
    sendWhatsAppBtn: 'ສົ່ງບິນໄປ WhatsApp (+8562096944959)',
    cancelOrderBtn: 'ລົບຄຳສັ່ງ',
    confirmCancelOrder: 'ຕ້ອງການລົບຄຳສັ່ງຊື້ນີ້ອອກແທ້ບໍ່?',
    toastOrderCancelled: 'ລົບຄຳສັ່ງຊື້ອອກແລ້ວ',
    contactTitle: 'ຊ່ອງທາງຕິດຕໍ່ເຈົ້າຂອງຮ້ານ',
    contactDesc: 'ເມື່ອລູກຄ້າກົດສັ່ງຊື້ ລະບົບຈະສົ່ງຂໍ້ມູນເຂົ້າ Google Sheets, Email ແລະ ສົ່ງບິນໄປ WhatsApp +8562096944959.',
    contactOwnerLabel: 'ຜູ້ດູແລຮ້ານ',
    contactWaLabel: 'WhatsApp ຮ້ານ',
    contactPhoneLabel: 'ເບີໂທລະສັບ',
    contactEmailLabel: 'ອີເມວແຈ້ງເຕືອນ',
    footerNote: 'ລະບົບຮ້ານຄ້າອອນລາຍນ໌ VONGVILAY STORE',
    toastAdded: 'ເພີ່ມສິນຄ້າໃສ່ກະຕ່າແລ້ວ',
    toastPromoOk: 'ນຳໃຊ້ໂຄ້ດ SAVE10 ສຳເລັດ (-10%)',
    toastPromoErr: 'ໂຄ້ດສ່ວນຫຼຸດບໍ່ຖືກຕ້ອງ (ລອງ SAVE10)',
    toastPromoAlreadyUsed: 'ສິດສ່ວນຫຼຸດ 10% ຂອງໂປໂມຊັ່ນນີ້ຖືກໃຊ້ໄປແລ້ວ (ຈຳຊື່/ເບີ/ເຄື່ອງ/Google/IP)',
    toastCartEmpty: 'ກະລຸນາເພີ່ມສິນຄ້າໃສ່ກະຕ່າກ່ອນ',
    toastOrderOk: 'ສັ່ງຊື້ສຳເລັດ ແລະ ສົ່ງບິນໄປຫາຮ້ານແລ້ວ',
    toastProdAdded: 'ໂພດສິນຄ້າໃໝ່ສຳເລັດແລ້ວ',
    toastProdUpdated: 'ແກ້ໄຂຂໍ້ມູນສິນຄ້າສຳເລັດແລ້ວ',
    toastProdDeleted: 'ລົບສິນຄ້າສຳເລັດແລ້ວ',
    toastProdCleared: 'ລ້າງສິນຄ້າທີ່ໂພດເອງແລ້ວ',
    toastPayAdded: 'ເພີ່ມຊ່ອງທາງຊຳລະເງິນແລ້ວ',
    toastPayUpdated: 'ແກ້ໄຂຊ່ອງທາງຊຳລະເງິນແລ້ວ',
    toastPayDeleted: 'ລົບຊ່ອງທາງຊຳລະເງິນແລ້ວ',
    toastSynced: 'Sync ຂໍ້ມູນສຳເລັດແລ້ວ',
    toastCopied: 'ຄັດລອກຂໍ້ມູນແລ້ວ',
    toastAdminOnly: 'ສະເພາະແອັດມິ້ນເທົ່ານັ້ນ',
    toastAdminIn: 'ເຂົ້າສູ່ໂໝດແອັດມິ້ນແລ້ວ',
    toastAdminOut: 'ອອກຈາກໂໝດແອັດມິ້ນແລ້ວ',
    toastAdminWrongPin: 'ລະຫັດແອັດມິ້ນບໍ່ຖືກຕ້ອງ'
  },
  th: {
    topbar: '✨ ส่งไวทั่วประเทศ • ใช้โค้ด SAVE10 ลดทันที 10% (1 ครั้ง/ผู้ใช้/โปรโมชั่น) • WhatsApp: +8562096944959',
    brandSub: 'ร้านค้าออนไลน์ครบวงจร',
    adminLogin: '🔒 Admin',
    adminLogout: '🔓 Admin (ออก)',
    addProdBtn: 'โพสต์สินค้า',
    addPayChannelBtn: 'QR & บัตร/กระเป๋า',
    editProdBtn: 'แก้ไข',
    delProdBtn: 'ลบ',
    syncProdBtn: 'Sync',
    ordersBtn: 'ประวัติคำสั่งซื้อ',
    cartBtn: 'ตะกร้า',
    heroPill: 'สินค้าคุณภาพคัดสรรพิเศษ',
    heroTitle: 'ช้อปออนไลน์ง่าย รวดเร็ว และมั่นใจได้',
    heroDesc: 'เลือกชมสินค้าอิเล็กทรอนิกส์ ของใช้ในบ้าน และอุปกรณ์เสริม พร้อมเลือกขนส่ง ชำระผ่าน QR / Mastercard & Credit Card และส่งบิล.',
    heroShopCta: 'เลือกซื้อสินค้า',
    heroPromoCta: 'ใช้โค้ด SAVE10',
    stat1: 'สินค้าคุณภาพคัดสรร',
    stat2: 'รับคำสั่งซื้อตลอด 24 ชม.',
    stat3: 'ส่วนลด 10% (1 ครั้ง/โปร)',
    stat4: 'WhatsApp แจ้งเตือนร้าน',
    cats: { all: 'ทั้งหมด', electronics: 'อิเล็กทรอนิกส์', accessories: 'อุปกรณ์เสริม', home: 'ของใช้ในบ้าน' },
    searchPlaceholder: 'ค้นหาชื่อสินค้า หรือรายละเอียด...',
    sortFeatured: 'แนะนำ',
    sortPriceAsc: 'ราคา: น้อยไปมาก',
    sortPriceDesc: 'ราคา: มากไปน้อย',
    sortRating: 'คะแนนสูงสุด',
    addToCart: 'หยิบใส่ตะกร้า',
    buyNow: 'ซื้อทันที',
    quickView: 'เปิดหน้าสินค้า',
    backToCatalog: '← กลับไปหน้าสินค้า',
    relatedProductsTitle: 'สินค้าที่เกี่ยวข้องในหมวดเดียวกัน',
    specCategoryLabel: 'หมวดหมู่',
    specCodeLabel: 'รหัสสินค้า',
    specStatusLabel: 'สถานะ',
    specStatusVal: 'พร้อมสั่งซื้อ / จัดส่งทั่วประเทศ',
    specRatingLabel: 'คะแนนรีวิว',
    productNotFound: 'ไม่พบหน้าสินค้านี้ หรือสินค้าอาจถูกลบออกแล้ว.',
    emptyProducts: 'ไม่พบสินค้าที่ตรงกับการค้นหา.',
    cartTitle: 'ตะกร้าสินค้าของคุณ',
    emptyCart: 'ยังไม่มีสินค้าในตะกร้า.',
    applyPromo: 'ใช้งาน',
    promoRuleNote: 'SAVE10 (-10%): ใช้ได้ 1 ครั้งต่อผู้ใช้ (จำชื่อ เบอร์ เครื่อง บัญชี Google และ IP) จนกว่าจะมีโปรโมชั่นใหม่.',
    subtotal: 'ยอดรวมสินค้า',
    discount: 'ส่วนลด',
    shipping: 'ค่าจัดส่ง',
    freeShipping: 'ฟรี',
    total: 'ยอดชำระทั้งหมด',
    checkoutBtn: 'ดำเนินการสั่งซื้อ',
    addProdModalTitle: 'โพสต์สินค้าใหม่เข้าร้าน',
    editProdModalTitle: 'แก้ไขข้อมูลสินค้า',
    lblProdName: 'ชื่อสินค้า',
    lblProdPrice: 'ราคา (LAK)',
    lblProdCategory: 'หมวดหมู่',
    lblProdBadge: 'ป้าย (เช่น NEW, HOT)',
    lblProdRating: 'คะแนนดาว (★)',
    lblProdImg: 'ลิงก์รูปภาพ (Google Drive หรือ URL)',
    lblProdDesc: 'รายละเอียดสินค้า',
    saveProdBtn: 'บันทึกสินค้า',
    clearCustomProdBtn: 'ล้างสินค้าที่โพสต์เอง',
    adminPayPanelTitle: 'จัดการ QR Code และ Mastercard & Credit Card (แสดงให้ลูกค้าชำระ)',
    adminPayAddBtn: 'เพิ่ม QR / บัตร',
    payChannelAddTitle: 'เพิ่มช่องทาง QR Code / Mastercard & Credit Card',
    payChannelEditTitle: 'แก้ไขช่องทางชำระเงิน',
    lblPayChannelType: 'ประเภทช่องทาง',
    optPayTypeQr: 'QR Code ธนาคาร / การโอน',
    optPayTypeWallet: 'Mastercard & Credit Card / กระเป๋าออนไลน์',
    lblPayChannelName: 'ชื่อช่องทาง (เช่น BCEL QR, Mastercard & Credit Card)',
    lblPayChannelAccount: 'เลขบัญชี / เลขบัตรหรือกระเป๋า / เบอร์',
    lblPayChannelHolder: 'ชื่อเจ้าของบัญชี / บัตร',
    lblPayChannelQrUrl: 'ลิงก์รูป QR Code (Google Drive หรือ URL)',
    lblPayChannelQrFile: 'หรืออัปโหลดไฟล์รูป QR Code จากเครื่อง',
    lblPayChannelNote: 'คำแนะนำให้ลูกค้า',
    savePayChannelBtn: 'บันทึกช่องทางชำระ',
    checkoutTitle: 'ยืนยันข้อมูลการสั่งซื้อ',
    lblName: 'ชื่อ - นามสกุล',
    lblPhone: 'เบอร์โทรศัพท์ติดต่อ',
    lblGoogleEmail: 'บัญชี Google / Gmail (ถ้ามี — ผูกสิทธิ์ส่วนลด 10%)',
    lblCourier: 'บริษัทขนส่ง',
    lblAddress: 'ที่อยู่จัดส่ง',
    lblPayment: 'วิธีชำระเงิน',
    payCod: 'เก็บเงินปลายทาง (COD)',
    payBank: 'โอนผ่านธนาคาร / QR Code',
    payWallet: 'Mastercard & Credit Card (บัตรมาสเตอร์การ์ด / บัตรเครดิต)',
    checkoutCourierLabel: 'บริษัทขนส่งที่เลือก',
    confirmOrderBtn: 'ยืนยันคำสั่งซื้อและส่งบิล',
    ordersModalTitle: 'ประวัติคำสั่งซื้อ',
    noOrders: 'ยังไม่มีประวัติคำสั่งซื้อ.',
    sendWhatsAppBtn: 'ส่งบิลไป WhatsApp (+8562096944959)',
    cancelOrderBtn: 'ลบคำสั่งซื้อ',
    confirmCancelOrder: 'ต้องการลบคำสั่งซื้อนี้ออกใช่หรือไม่?',
    toastOrderCancelled: 'ลบคำสั่งซื้อออกแล้ว',
    contactTitle: 'ช่องทางติดต่อเจ้าของร้าน',
    contactDesc: 'เมื่อลูกค้ากดสั่งซื้อ ระบบจะส่งข้อมูลเข้า Google Sheets, Email และส่งบิลไป WhatsApp +8562096944959.',
    contactOwnerLabel: 'ผู้ดูแลร้าน',
    contactWaLabel: 'WhatsApp ร้าน',
    contactPhoneLabel: 'เบอร์โทรศัพท์',
    contactEmailLabel: 'อีเมลแจ้งเตือน',
    footerNote: 'ระบบร้านค้าออนไลน์ VONGVILAY STORE',
    toastAdded: 'เพิ่มสินค้าลงตะกร้าแล้ว',
    toastPromoOk: 'ใช้โค้ด SAVE10 สำเร็จ (-10%)',
    toastPromoErr: 'โค้ดส่วนลดไม่ถูกต้อง (ลอง SAVE10)',
    toastPromoAlreadyUsed: 'สิทธิ์ส่วนลด 10% ของโปรโมชั่นนี้ถูกใช้ไปแล้ว (จำชื่อ/เบอร์/เครื่อง/Google/IP)',
    toastCartEmpty: 'กรุณาเพิ่มสินค้าลงตะกร้าก่อน',
    toastOrderOk: 'สั่งซื้อสำเร็จและส่งบิลไปยังร้านแล้ว',
    toastProdAdded: 'โพสต์สินค้าใหม่สำเร็จแล้ว',
    toastProdUpdated: 'แก้ไขข้อมูลสินค้าสำเร็จแล้ว',
    toastProdDeleted: 'ลบสินค้าสำเร็จแล้ว',
    toastProdCleared: 'ล้างสินค้าที่โพสต์เองแล้ว',
    toastPayAdded: 'เพิ่มช่องทางชำระเงินแล้ว',
    toastPayUpdated: 'แก้ไขช่องทางชำระเงินแล้ว',
    toastPayDeleted: 'ลบช่องทางชำระเงินแล้ว',
    toastSynced: 'Sync ข้อมูลเรียบร้อยแล้ว',
    toastCopied: 'คัดลอกข้อมูลแล้ว',
    toastAdminOnly: 'เฉพาะแอดมินเท่านั้น',
    toastAdminIn: 'เข้าสู่โหมดแอดมินแล้ว',
    toastAdminOut: 'ออกจากโหมดแอดมินแล้ว',
    toastAdminWrongPin: 'รหัสแอดมินไม่ถูกต้อง'
  },
  vi: {
    topbar: '✨ Giao hàng nhanh • Mã SAVE10 giảm 10% (1 lần/khách/đợt) • WhatsApp: +8562096944959',
    brandSub: 'Cửa hàng trực tuyến toàn diện',
    adminLogin: '🔒 Admin',
    adminLogout: '🔓 Admin (Thoát)',
    addProdBtn: 'Đăng sản phẩm',
    addPayChannelBtn: 'QR & Thẻ/Ví',
    editProdBtn: 'Sửa',
    delProdBtn: 'Xóa',
    syncProdBtn: 'Sync',
    ordersBtn: 'Đơn đã đặt',
    cartBtn: 'Giỏ hàng',
    heroPill: 'Sản phẩm chọn lọc chất lượng cao',
    heroTitle: 'Mua sắm trực tuyến nhanh chóng và tiện lợi',
    heroDesc: 'Khám phá thiết bị điện tử, đồ gia dụng và phụ kiện với chọn đơn vị vận chuyển, thanh toán QR / Mastercard & Credit Card và gửi đơn.',
    heroShopCta: 'Khám phá sản phẩm',
    heroPromoCta: 'Dùng mã SAVE10',
    stat1: 'Sản phẩm chọn lọc',
    stat2: 'Đặt hàng 24/7',
    stat3: 'Giảm 10% (1 lần/đợt)',
    stat4: 'WhatsApp cửa hàng',
    cats: { all: 'Tất cả', electronics: 'Điện tử', accessories: 'Phụ kiện', home: 'Gia dụng' },
    searchPlaceholder: 'Tìm tên sản phẩm hoặc mô tả...',
    sortFeatured: 'Nổi bật',
    sortPriceAsc: 'Giá: Thấp đến cao',
    sortPriceDesc: 'Giá: Cao đến thấp',
    sortRating: 'Đánh giá cao nhất',
    addToCart: 'Thêm vào giỏ',
    buyNow: 'Mua ngay',
    quickView: 'Trang sản phẩm',
    backToCatalog: '← Quay lại danh sách',
    relatedProductsTitle: 'Sản phẩm liên quan cùng danh mục',
    specCategoryLabel: 'Danh mục',
    specCodeLabel: 'Mã sản phẩm',
    specStatusLabel: 'Trạng thái',
    specStatusVal: 'Sẵn sàng đặt hàng / Giao toàn quốc',
    specRatingLabel: 'Đánh giá',
    productNotFound: 'Không tìm thấy trang sản phẩm hoặc sản phẩm đã bị xóa.',
    emptyProducts: 'Không tìm thấy sản phẩm phù hợp.',
    cartTitle: 'Giỏ hàng của bạn',
    emptyCart: 'Giỏ hàng đang trống.',
    applyPromo: 'Áp dụng',
    promoRuleNote: 'SAVE10 (-10%): Dùng 1 lần/người (nhớ tên, SĐT, thiết bị, Google & IP) cho đến khi có khuyến mãi mới.',
    subtotal: 'Tạm tính',
    discount: 'Giảm giá',
    shipping: 'Phí vận chuyển',
    freeShipping: 'Miễn phí',
    total: 'Tổng thanh toán',
    checkoutBtn: 'Tiến hành đặt hàng',
    addProdModalTitle: 'Đăng sản phẩm mới',
    editProdModalTitle: 'Chỉnh sửa sản phẩm',
    lblProdName: 'Tên sản phẩm',
    lblProdPrice: 'Giá (LAK)',
    lblProdCategory: 'Danh mục',
    lblProdBadge: 'Nhãn (VD: NEW, HOT)',
    lblProdRating: 'Số sao (★)',
    lblProdImg: 'Link ảnh (Google Drive hoặc URL)',
    lblProdDesc: 'Mô tả sản phẩm',
    saveProdBtn: 'Lưu sản phẩm',
    clearCustomProdBtn: 'Xóa SP tự đăng',
    adminPayPanelTitle: 'Quản lý QR Code & Mastercard / Thẻ tín dụng (Hiển thị cho khách thanh toán)',
    adminPayAddBtn: 'Thêm QR / Thẻ',
    payChannelAddTitle: 'Thêm kênh QR Code / Mastercard & Thẻ tín dụng',
    payChannelEditTitle: 'Chỉnh sửa kênh thanh toán',
    lblPayChannelType: 'Loại kênh',
    optPayTypeQr: 'QR Code ngân hàng / chuyển khoản',
    optPayTypeWallet: 'Mastercard & Credit Card / Ví điện tử',
    lblPayChannelName: 'Tên kênh (VD: BCEL QR, Mastercard & Credit Card)',
    lblPayChannelAccount: 'Số tài khoản / Thẻ hoặc Ví / SĐT',
    lblPayChannelHolder: 'Chủ tài khoản / Chủ thẻ',
    lblPayChannelQrUrl: 'Link ảnh QR Code (Google Drive hoặc URL)',
    lblPayChannelQrFile: 'Hoặc tải ảnh QR Code từ máy',
    lblPayChannelNote: 'Hướng dẫn cho khách',
    savePayChannelBtn: 'Lưu kênh thanh toán',
    checkoutTitle: 'Xác nhận thông tin đặt hàng',
    lblName: 'Họ và tên',
    lblPhone: 'Số điện thoại',
    lblGoogleEmail: 'Tài khoản Google / Gmail (nếu có — ràng buộc ưu đãi 10%)',
    lblCourier: 'Đơn vị vận chuyển',
    lblAddress: 'Địa chỉ nhận hàng',
    lblPayment: 'Phương thức thanh toán',
    payCod: 'Thanh toán khi nhận hàng (COD)',
    payBank: 'Chuyển khoản ngân hàng / QR Code',
    payWallet: 'Mastercard & Credit Card (Thẻ Mastercard / Tín dụng)',
    checkoutCourierLabel: 'Đơn vị vận chuyển đã chọn',
    confirmOrderBtn: 'Xác nhận và gửi đơn',
    ordersModalTitle: 'Lịch sử đơn hàng',
    noOrders: 'Chưa có đơn hàng nào.',
    sendWhatsAppBtn: 'Gửi đơn qua WhatsApp (+8562096944959)',
    cancelOrderBtn: 'Hủy đơn hàng',
    confirmCancelOrder: 'Bạn có chắc muốn xóa đơn hàng này không?',
    toastOrderCancelled: 'Đã xóa đơn hàng',
    contactTitle: 'Thông tin liên hệ chủ cửa hàng',
    contactDesc: 'Khi khách đặt hàng, hệ thống gửi dữ liệu tới Google Sheets, Email và WhatsApp +8562096944959.',
    contactOwnerLabel: 'Quản lý cửa hàng',
    contactWaLabel: 'WhatsApp cửa hàng',
    contactPhoneLabel: 'Số điện thoại',
    contactEmailLabel: 'Email thông báo',
    footerNote: 'Nền tảng cửa hàng VONGVILAY STORE',
    toastAdded: 'Đã thêm sản phẩm vào giỏ',
    toastPromoOk: 'Đã áp dụng mã SAVE10 (-10%)',
    toastPromoErr: 'Mã giảm giá không hợp lệ (thử SAVE10)',
    toastPromoAlreadyUsed: 'Ưu đãi 10% đợt này đã được sử dụng (nhớ tên/SĐT/thiết bị/Google/IP)',
    toastCartEmpty: 'Vui lòng thêm sản phẩm vào giỏ trước',
    toastOrderOk: 'Đặt hàng thành công và đã gửi thông báo',
    toastProdAdded: 'Đã đăng sản phẩm mới',
    toastProdUpdated: 'Đã cập nhật sản phẩm',
    toastProdDeleted: 'Đã xóa sản phẩm',
    toastProdCleared: 'Đã xóa sản phẩm tự đăng',
    toastPayAdded: 'Đã thêm kênh thanh toán',
    toastPayUpdated: 'Đã cập nhật kênh thanh toán',
    toastPayDeleted: 'Đã xóa kênh thanh toán',
    toastSynced: 'Đã Sync dữ liệu thành công',
    toastCopied: 'Đã sao chép',
    toastAdminOnly: 'Chỉ dành cho Admin',
    toastAdminIn: 'Đã bật chế độ Admin',
    toastAdminOut: 'Đã tắt chế độ Admin',
    toastAdminWrongPin: 'Mã PIN Admin không đúng'
  },
  en: {
    topbar: '✨ Fast delivery • Code SAVE10 for 10% off (1x/user/promo) • WhatsApp: +8562096944959',
    brandSub: 'Modern Online Storefront',
    adminLogin: '🔒 Admin',
    adminLogout: '🔓 Admin (Exit)',
    addProdBtn: 'Post Product',
    addPayChannelBtn: 'QR & Cards',
    editProdBtn: 'Edit',
    delProdBtn: 'Delete',
    syncProdBtn: 'Sync',
    ordersBtn: 'Orders',
    cartBtn: 'Cart',
    heroPill: 'Curated Everyday Essentials',
    heroTitle: 'Shop Smarter with Fast Checkout & Instant Receipts',
    heroDesc: 'Browse electronics, home gear, and accessories with courier selection, QR / Mastercard & Credit Card checkout, and instant order dispatch.',
    heroShopCta: 'Browse Catalog',
    heroPromoCta: 'Apply SAVE10',
    stat1: 'Curated Products',
    stat2: '24/7 Order Intake',
    stat3: '10% Promo (1x/Batch)',
    stat4: 'Store WhatsApp',
    cats: { all: 'All', electronics: 'Electronics', accessories: 'Accessories', home: 'Home & Living' },
    searchPlaceholder: 'Search products or specs...',
    sortFeatured: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortRating: 'Top Rated',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    quickView: 'Product Page',
    backToCatalog: '← Back to Store',
    relatedProductsTitle: 'Related Products in This Category',
    specCategoryLabel: 'Category',
    specCodeLabel: 'Product ID',
    specStatusLabel: 'Availability',
    specStatusVal: 'In Stock / Nationwide Delivery',
    specRatingLabel: 'Rating',
    productNotFound: 'This product page was not found or may have been removed.',
    emptyProducts: 'No matching products found.',
    cartTitle: 'Your Shopping Cart',
    emptyCart: 'Your cart is currently empty.',
    applyPromo: 'Apply',
    promoRuleNote: 'SAVE10 (-10%): Once per user (tracks name, phone, device, Google account & IP) until a new promo batch.',
    subtotal: 'Subtotal',
    discount: 'Discount',
    shipping: 'Shipping',
    freeShipping: 'Free',
    total: 'Total',
    checkoutBtn: 'Proceed to Checkout',
    addProdModalTitle: 'Post New Store Product',
    editProdModalTitle: 'Edit Store Product',
    lblProdName: 'Product Name',
    lblProdPrice: 'Price (LAK)',
    lblProdCategory: 'Category',
    lblProdBadge: 'Badge (e.g. NEW, HOT)',
    lblProdRating: 'Star Rating (★)',
    lblProdImg: 'Image URL (Google Drive or URL)',
    lblProdDesc: 'Description',
    saveProdBtn: 'Save Product',
    clearCustomProdBtn: 'Clear Custom',
    adminPayPanelTitle: 'Manage QR Codes & Mastercard / Credit Cards (Shown to Customers)',
    adminPayAddBtn: 'Add QR / Card',
    payChannelAddTitle: 'Add QR Code / Mastercard & Credit Card',
    payChannelEditTitle: 'Edit Payment Channel',
    lblPayChannelType: 'Channel Type',
    optPayTypeQr: 'Bank / Transfer QR Code',
    optPayTypeWallet: 'Mastercard & Credit Card / Wallet',
    lblPayChannelName: 'Channel Name (e.g. BCEL QR, Mastercard & Credit Card)',
    lblPayChannelAccount: 'Account / Card or Wallet ID / Phone',
    lblPayChannelHolder: 'Account / Card Holder Name',
    lblPayChannelQrUrl: 'QR Code Image URL (Google Drive or URL)',
    lblPayChannelQrFile: 'Or Upload QR Image from Device',
    lblPayChannelNote: 'Customer Payment Note',
    savePayChannelBtn: 'Save Payment Channel',
    checkoutTitle: 'Checkout Details',
    lblName: 'Full Name',
    lblPhone: 'Phone Number',
    lblGoogleEmail: 'Google Account / Gmail (optional — binds 10% promo)',
    lblCourier: 'Shipping Courier',
    lblAddress: 'Delivery Address',
    lblPayment: 'Payment Method',
    payCod: 'Cash on Delivery (COD)',
    payBank: 'Bank Transfer / QR Code',
    payWallet: 'Mastercard & Credit Card',
    checkoutCourierLabel: 'Selected Courier',
    confirmOrderBtn: 'Place Order & Notify Store',
    ordersModalTitle: 'Order History',
    noOrders: 'No orders placed yet.',
    sendWhatsAppBtn: 'Send Order to WhatsApp (+8562096944959)',
    cancelOrderBtn: 'Remove Order',
    confirmCancelOrder: 'Remove this order from your history?',
    toastOrderCancelled: 'Order removed',
    contactTitle: 'Store Owner Contact',
    contactDesc: 'Orders dispatch to Google Sheets, Email, and WhatsApp +8562096944959.',
    contactOwnerLabel: 'Store Owner',
    contactWaLabel: 'Store WhatsApp',
    contactPhoneLabel: 'Phone',
    contactEmailLabel: 'Notification Email',
    footerNote: 'VONGVILAY STORE Web App',
    toastAdded: 'Added to cart',
    toastPromoOk: 'Applied SAVE10 (-10%)',
    toastPromoErr: 'Invalid code (try SAVE10)',
    toastPromoAlreadyUsed: 'This batch 10% promo was already claimed (name/phone/device/Google/IP)',
    toastCartEmpty: 'Add at least one item first',
    toastOrderOk: 'Order placed and sent to store',
    toastProdAdded: 'New product posted',
    toastProdUpdated: 'Product updated',
    toastProdDeleted: 'Product deleted',
    toastProdCleared: 'Cleared custom products',
    toastPayAdded: 'Payment channel added',
    toastPayUpdated: 'Payment channel updated',
    toastPayDeleted: 'Payment channel deleted',
    toastSynced: 'Synced data',
    toastCopied: 'Copied to clipboard',
    toastAdminOnly: 'Admin access required',
    toastAdminIn: 'Admin mode enabled',
    toastAdminOut: 'Admin mode exited',
    toastAdminWrongPin: 'Incorrect admin PIN'
  }
};

const storedChannels = JSON.parse(localStorage.getItem(PAYMENT_CHANNELS_KEY) || 'null');

const state = {
  lang: localStorage.getItem('vs_lang') || 'lo',
  category: 'all',
  promoCode: localStorage.getItem('vs_promo') || '',
  cart: JSON.parse(localStorage.getItem('vs_cart') || '[]'),
  orders: JSON.parse(localStorage.getItem('vs_orders') || '[]'),
  customProducts: JSON.parse(localStorage.getItem(CUSTOM_PRODUCTS_KEY) || '[]'),
  remoteProducts: [],
  paymentChannels: Array.isArray(storedChannels) && storedChannels.length ? storedChannels : [...DEFAULT_PAYMENT_CHANNELS]
};

function getOrCreateDeviceId() {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    const sig = [
      screen && screen.width ? `${screen.width}x${screen.height}` : '',
      Intl && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : '',
      navigator.platform || ''
    ].join('|');
    id =
      (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`) +
      (sig ? `-${btoa(unescape(encodeURIComponent(sig))).slice(0, 10)}` : '');
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

function normalizePhoneKey(phone) {
  let digits = String(phone || '').replace(/\D+/g, '');
  if (digits.startsWith('00856')) digits = digits.slice(5);
  else if (digits.startsWith('856') && digits.length > 9) digits = digits.slice(3);
  else if (digits.startsWith('0') && digits.length >= 9) digits = digits.slice(1);
  return digits;
}

function normalizeNameKey(name) {
  return String(name || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function normalizeEmailKey(email) {
  return String(email || '').toLowerCase().trim();
}

async function getClientIpSafe() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
    clearTimeout(timer);
    const data = await res.json();
    return data && data.ip ? String(data.ip).trim() : '';
  } catch (_) {
    return '';
  }
}

function getLocalPromoClaims() {
  try {
    return JSON.parse(localStorage.getItem(PROMO_CLAIMS_KEY) || '[]');
  } catch (_) {
    return [];
  }
}

function recordLocalPromoClaim(entry) {
  const list = getLocalPromoClaims();
  list.push(entry);
  localStorage.setItem(PROMO_CLAIMS_KEY, JSON.stringify(list));
}

function hasClaimedPromoInCurrentBatch({ name, phone, googleEmail, deviceId, ip }) {
  const nPhone = normalizePhoneKey(phone);
  const nName = normalizeNameKey(name);
  const nEmail = normalizeEmailKey(googleEmail);
  const cleanDevice = String(deviceId || '').trim();
  const cleanIp = String(ip || '').trim();

  const batchClaims = getLocalPromoClaims().filter((c) => c.campaignId === ACTIVE_PROMO_CAMPAIGN_ID);
  return batchClaims.some((c) => {
    if (cleanDevice && c.deviceId && c.deviceId === cleanDevice) return true;
    if (nPhone && c.normPhone && c.normPhone === nPhone) return true;
    if (nName && c.normName && c.normName === nName) return true;
    if (nEmail && c.normEmail && c.normEmail === nEmail) return true;
    if (cleanIp && c.ip && c.ip === cleanIp) return true;
    return false;
  });
}

async function checkPromoClaimOnServer({ name, phone, googleEmail, deviceId, ip }) {
  if (!GAS_ORDER_WEBHOOK_URL) return { eligible: true };
  try {
    const res = await fetch(GAS_ORDER_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'check_promo',
        campaignId: ACTIVE_PROMO_CAMPAIGN_ID,
        name,
        phone,
        googleEmail,
        deviceId,
        ip
      })
    });
    const text = await res.text();
    const data = JSON.parse(text);
    if (data && typeof data.eligible === 'boolean') {
      return data;
    }
    return { eligible: true };
  } catch (_) {
    return { eligible: true };
  }
}

function extractDriveFileId(url) {
  const str = String(url || '').trim();
  if (!str || str.startsWith('data:image/')) return '';
  const fileMatch = str.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch && fileMatch[1]) return fileMatch[1];
  const idParamMatch = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch && idParamMatch[1]) return idParamMatch[1];
  const lh3Match = str.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (lh3Match && lh3Match[1]) return lh3Match[1];
  return '';
}

function normalizeMediaUrl(url, fallbackUrl = '') {
  const str = String(url || '').trim();
  if (!str) return fallbackUrl;
  const fileId = extractDriveFileId(str);
  if (fileId) {
    return `https://lh3.googleusercontent.com/d/${fileId}`;
  }
  return str;
}

function handleSmartImageError(imgEl, originalUrl, fallbackUrl = '') {
  const fileId = extractDriveFileId(originalUrl);
  if (fileId && !imgEl.dataset.ucTried) {
    imgEl.dataset.ucTried = '1';
    imgEl.src = `https://drive.google.com/uc?export=view&id=${fileId}`;
    return;
  }
  if (fallbackUrl && !imgEl.dataset.fallbackTried) {
    imgEl.dataset.fallbackTried = '1';
    imgEl.src = fallbackUrl;
  }
}

function getProductIdFromHash() {
  const h = window.location.hash || '';
  const match = h.match(/^#product\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

function navigateToProductPage(id, pushHash = true) {
  activeProductId = id;
  if (pushHash && window.location.hash !== `#product/${encodeURIComponent(id)}`) {
    window.location.hash = `#product/${encodeURIComponent(id)}`;
  }
  syncRouteView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToCatalog(resetAll = false) {
  activeProductId = null;
  if (window.location.hash && window.location.hash.startsWith('#product/')) {
    history.pushState(null, '', window.location.pathname + window.location.search);
  }
  if (resetAll) resetFilters();
  syncRouteView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncRouteView() {
  const hashId = getProductIdFromHash();
  const targetId = activeProductId || hashId;
  const storefrontEl = document.getElementById('storefrontView');
  const productPageEl = document.getElementById('productPageView');

  if (targetId) {
    activeProductId = targetId;
    storefrontEl.style.display = 'none';
    productPageEl.style.display = 'block';
    renderProductPage(targetId);
  } else {
    activeProductId = null;
    storefrontEl.style.display = 'block';
    productPageEl.style.display = 'none';
  }
}

function renderProductPage(id) {
  const dict = t();
  const catalog = getAllProducts();
  const p = catalog.find((item) => item.id === id);
  const container = document.getElementById('productPageContent');
  const breadcrumb = document.getElementById('productBreadcrumb');
  const relatedWrap = document.getElementById('relatedProductsWrap');
  const relatedGrid = document.getElementById('relatedProductsGrid');

  document.getElementById('backToCatalogBtn').textContent = dict.backToCatalog;
  document.getElementById('relatedProductsTitle').textContent = dict.relatedProductsTitle;

  if (!p) {
    breadcrumb.textContent = '';
    relatedWrap.style.display = 'none';
    container.innerHTML = `
      <div class="empty">
        <p style="margin-bottom:14px;">${dict.productNotFound}</p>
        <button type="button" class="btn-accent" onclick="navigateToCatalog(false)">${dict.backToCatalog}</button>
      </div>
    `;
    return;
  }

  const txt = getProductText(p);
  const catLabel = dict.cats[p.category] || p.category;
  const fallbackImg = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
  const imgUrl = normalizeMediaUrl(p.img, fallbackImg);
  const rawEsc = String(p.img || '').replace(/'/g, "\\'");

  breadcrumb.textContent = `${dict.cats.all} / ${catLabel} / ${txt.name}`;

  container.innerHTML = `
    <div class="product-detail-card">
      <div class="detail-gallery">
        <img src="${imgUrl}" alt="${txt.name}" onerror="handleSmartImageError(this, '${rawEsc}', '${fallbackImg}')" />
        ${p.badge ? `<span class="card-tag" style="top:14px;left:14px;font-size:12px;padding:5px 12px;">${p.badge}</span>` : ''}
      </div>
      <div class="detail-info">
        <div class="detail-cat">${catLabel}</div>
        <h1 class="detail-title">${txt.name}</h1>
        <div class="detail-meta-row">
          <span class="detail-price">${formatPrice(p.price)}</span>
          <span class="rating" style="font-size:14px;">★ ${Number(p.rating || 5).toFixed(1)}</span>
        </div>
        <p class="detail-desc">${txt.desc}</p>
        <div class="detail-specs">
          <div class="detail-spec-item">
            <span>${dict.specCategoryLabel}</span>
            <strong>${catLabel}</strong>
          </div>
          <div class="detail-spec-item">
            <span>${dict.specCodeLabel}</span>
            <strong>${p.id}</strong>
          </div>
          <div class="detail-spec-item">
            <span>${dict.specStatusLabel}</span>
            <strong>${dict.specStatusVal}</strong>
          </div>
          <div class="detail-spec-item">
            <span>${dict.specRatingLabel}</span>
            <strong>★ ${Number(p.rating || 5).toFixed(1)} / 5.0</strong>
          </div>
        </div>
        <div class="detail-actions">
          <button type="button" class="btn-add" onclick="addToCart('${p.id}')">🛒 ${dict.addToCart}</button>
          <button type="button" class="btn-accent" onclick="buyProductNow('${p.id}')">⚡ ${dict.buyNow}</button>
        </div>
      </div>
    </div>
  `;

  const related = catalog.filter((item) => item.id !== p.id && item.category === p.category).slice(0, 4);
  if (related.length) {
    relatedWrap.style.display = 'block';
    relatedGrid.innerHTML = related
      .map((rel) => {
        const rTxt = getProductText(rel);
        const rImg = normalizeMediaUrl(rel.img, fallbackImg);
        const rRawEsc = String(rel.img || '').replace(/'/g, "\\'");
        return `
          <article class="card">
            <div class="card-media" onclick="navigateToProductPage('${rel.id}')">
              <img src="${rImg}" alt="${rTxt.name}" loading="lazy" onerror="handleSmartImageError(this, '${rRawEsc}', '${fallbackImg}')" />
              ${rel.badge ? `<span class="card-tag">${rel.badge}</span>` : ''}
            </div>
            <div class="card-body">
              <div class="card-cat">${dict.cats[rel.category] || rel.category}</div>
              <h3 class="card-title" onclick="navigateToProductPage('${rel.id}')">${rTxt.name}</h3>
              <p class="card-desc">${rTxt.desc}</p>
              <div class="card-meta">
                <span class="price">${formatPrice(rel.price)}</span>
                <span class="rating">★ ${Number(rel.rating || 5).toFixed(1)}</span>
              </div>
              <div class="card-actions">
                <button class="btn-add" onclick="addToCart('${rel.id}')">${dict.addToCart}</button>
                <button class="btn-view" onclick="navigateToProductPage('${rel.id}')">${dict.quickView}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  } else {
    relatedWrap.style.display = 'none';
  }
}

function buyProductNow(id) {
  addToCart(id);
  openCheckoutModal();
}

function requireAdmin() {
  if (!isAdmin) {
    showToast(t().toastAdminOnly);
    return false;
  }
  return true;
}

function toggleAdminMode() {
  if (isAdmin) {
    isAdmin = false;
    editingProductId = null;
    editingPayChannelId = null;
    sessionStorage.removeItem('vs_admin_mode');
    syncAdminUI();
    showToast(t().toastAdminOut);
    return;
  }

  const entered = prompt('Admin PIN:');
  if (entered === null) return;

  if (entered === ADMIN_PIN) {
    isAdmin = true;
    sessionStorage.setItem('vs_admin_mode', '1');
    syncAdminUI();
    showToast(t().toastAdminIn);
  } else {
    showToast(t().toastAdminWrongPin);
  }
}

function syncAdminUI() {
  const dict = t();
  document.body.classList.toggle('admin-active', isAdmin);

  const adminBtn = document.getElementById('adminToggleBtn');
  const addBtn = document.getElementById('addProdBtn');
  const addPayBtn = document.getElementById('addPayChannelBtn');
  const clearBtn = document.getElementById('clearCustomProdBtn');

  if (adminBtn) adminBtn.textContent = isAdmin ? dict.adminLogout : dict.adminLogin;
  if (addBtn) addBtn.style.display = isAdmin ? 'inline-flex' : 'none';
  if (addPayBtn) addPayBtn.style.display = isAdmin ? 'inline-flex' : 'none';
  if (clearBtn) clearBtn.style.display = isAdmin ? 'inline-flex' : 'none';

  if (!isAdmin) {
    editingProductId = null;
    editingPayChannelId = null;
    closeAddProductModal();
    closePayChannelModal();
  }

  renderAdminPaymentChannels();
  renderProducts();
  if (activeProductId) renderProductPage(activeProductId);
}

function getAllProducts() {
  return [...state.customProducts, ...state.remoteProducts, ...PRODUCTS];
}

function formatPrice(amount) {
  return `${Number(amount || 0).toLocaleString('en-US')} ₭`;
}

function t() {
  return UI[state.lang] || UI.lo;
}

function saveState() {
  localStorage.setItem('vs_lang', state.lang);
  localStorage.setItem('vs_promo', state.promoCode);
  localStorage.setItem('vs_cart', JSON.stringify(state.cart));
  localStorage.setItem('vs_orders', JSON.stringify(state.orders));
  localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(state.customProducts));
  localStorage.setItem(PAYMENT_CHANNELS_KEY, JSON.stringify(state.paymentChannels));
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyContactValue(val) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val).then(() => showToast(`${t().toastCopied}: ${val}`));
  } else {
    showToast(val);
  }
}

async function syncPaymentChannelsToSheet() {
  if (!GAS_ORDER_WEBHOOK_URL) return;
  try {
    await fetch(GAS_ORDER_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'save_payment_channels',
        adminPin: ADMIN_PIN,
        channels: state.paymentChannels
      })
    });
  } catch (err) {
    console.warn('Could not sync payment channels to sheet:', err);
  }
}

async function fetchPaymentChannelsFromGoogleSheet() {
  if (!GAS_ORDER_WEBHOOK_URL) return;
  try {
    const res = await fetch(`${GAS_ORDER_WEBHOOK_URL}?action=payment_channels&_=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === 'ok' && Array.isArray(data.channels) && data.channels.length) {
      state.paymentChannels = data.channels;
      saveState();
      renderAdminPaymentChannels();
      renderCheckoutPaymentDetails();
    }
  } catch (err) {
    console.warn('Could not fetch payment channels from Google Sheets:', err);
  }
}

async function fetchPromoInfoFromGoogleSheet() {
  if (!GAS_ORDER_WEBHOOK_URL) return;
  try {
    const res = await fetch(`${GAS_ORDER_WEBHOOK_URL}?action=promo_info&_=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === 'ok' && data.campaignId) {
      ACTIVE_PROMO_CAMPAIGN_ID = String(data.campaignId).trim();
    }
  } catch (_) {}
}

async function syncAllFromGoogleSheet(notify = false) {
  await Promise.all([
    fetchProductsFromGoogleSheet(false),
    fetchPaymentChannelsFromGoogleSheet(),
    fetchPromoInfoFromGoogleSheet()
  ]);
  if (notify) showToast(t().toastSynced);
}

function renderAdminPaymentChannels() {
  const dict = t();
  const grid = document.getElementById('adminPayChannelGrid');
  if (!grid) return;

  if (!state.paymentChannels.length) {
    grid.innerHTML = `<div class="empty" style="padding:20px;">${dict.noOrders}</div>`;
    return;
  }

  grid.innerHTML = state.paymentChannels
    .map((ch) => {
      const isWallet = ch.type === 'wallet';
      const badgeLabel = isWallet ? dict.optPayTypeWallet : dict.optPayTypeQr;
      const qrSrc = normalizeMediaUrl(ch.qrUrl, '');
      const rawEsc = String(ch.qrUrl || '').replace(/'/g, "\\'");
      return `
        <div class="pay-channel-card">
          <div class="pay-channel-top">
            <div>
              <span class="pay-type-pill ${isWallet ? 'wallet' : ''}">${badgeLabel}</span>
              <div class="pay-channel-title">${ch.name}</div>
            </div>
          </div>
          <div class="pay-channel-meta"><strong>${ch.account}</strong> • ${ch.holder || ''}</div>
          ${ch.note ? `<div class="pay-channel-meta">${ch.note}</div>` : ''}
          ${qrSrc ? `<img class="pay-channel-qr-preview" src="${qrSrc}" alt="${ch.name}" onerror="handleSmartImageError(this, '${rawEsc}')" />` : ''}
          <div class="pay-channel-actions">
            <button type="button" class="btn-admin-edit" onclick="editPayChannel('${ch.id}')">✏️ ${dict.editProdBtn}</button>
            <button type="button" class="btn-admin-del" onclick="deletePayChannel('${ch.id}')">🗑 ${dict.delProdBtn}</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function openPayChannelModal() {
  if (!requireAdmin()) return;
  editingPayChannelId = null;
  document.getElementById('payChannelModalTitle').textContent = t().payChannelAddTitle;
  document.getElementById('payChannelForm').reset();
  document.getElementById('payChannelType').value = 'qr';
  document.getElementById('payChannelModalBackdrop').classList.add('open');
}

function closePayChannelModal() {
  editingPayChannelId = null;
  document.getElementById('payChannelModalBackdrop').classList.remove('open');
}

function editPayChannel(id) {
  if (!requireAdmin()) return;
  const target = state.paymentChannels.find((c) => c.id === id);
  if (!target) return;

  editingPayChannelId = id;
  document.getElementById('payChannelModalTitle').textContent = t().payChannelEditTitle;
  document.getElementById('payChannelType').value = target.type || 'qr';
  document.getElementById('payChannelName').value = target.name || '';
  document.getElementById('payChannelAccount').value = target.account || '';
  document.getElementById('payChannelHolder').value = target.holder || '';
  document.getElementById('payChannelQrUrl').value = target.qrUrl || '';
  document.getElementById('payChannelQrFile').value = '';
  document.getElementById('payChannelNote').value = target.note || '';
  document.getElementById('payChannelModalBackdrop').classList.add('open');
}

async function deletePayChannel(id) {
  if (!requireAdmin()) return;
  state.paymentChannels = state.paymentChannels.filter((c) => c.id !== id);
  if (selectedCheckoutChannelId === id) selectedCheckoutChannelId = null;
  saveState();
  renderAdminPaymentChannels();
  renderCheckoutPaymentDetails();
  showToast(t().toastPayDeleted);
  await syncPaymentChannelsToSheet();
}

function handleQrFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      document.getElementById('payChannelQrUrl').value = reader.result;
    }
  };
  reader.readAsDataURL(file);
}

async function submitPayChannel(e) {
  e.preventDefault();
  if (!requireAdmin()) return;

  const type = document.getElementById('payChannelType').value;
  const name = document.getElementById('payChannelName').value.trim();
  const account = document.getElementById('payChannelAccount').value.trim();
  const holder = document.getElementById('payChannelHolder').value.trim();
  const qrUrl = document.getElementById('payChannelQrUrl').value.trim();
  const note = document.getElementById('payChannelNote').value.trim();

  if (editingPayChannelId) {
    state.paymentChannels = state.paymentChannels.map((c) => {
      if (c.id !== editingPayChannelId) return c;
      return { ...c, type, name, account, holder, qrUrl, note };
    });
    saveState();
    renderAdminPaymentChannels();
    renderCheckoutPaymentDetails();
    closePayChannelModal();
    showToast(t().toastPayUpdated);
    await syncPaymentChannelsToSheet();
    return;
  }

  const newChannel = {
    id: `pay-${Date.now()}`,
    type,
    name,
    account,
    holder,
    qrUrl,
    note
  };

  state.paymentChannels.unshift(newChannel);
  selectedCheckoutChannelId = newChannel.id;
  saveState();
  renderAdminPaymentChannels();
  renderCheckoutPaymentDetails();
  closePayChannelModal();
  showToast(t().toastPayAdded);
  await syncPaymentChannelsToSheet();
}

function getFilteredChannelsForMethod(method) {
  if (method === 'BANK') {
    const qrs = state.paymentChannels.filter((c) => c.type === 'qr');
    return qrs.length ? qrs : state.paymentChannels;
  }
  if (method === 'WALLET') {
    const wallets = state.paymentChannels.filter((c) => c.type === 'wallet');
    return wallets.length ? wallets : state.paymentChannels;
  }
  return [];
}

function selectCheckoutChannel(id) {
  selectedCheckoutChannelId = id;
  renderCheckoutPaymentDetails();
}

function renderCheckoutPaymentDetails() {
  const dict = t();
  const method = document.getElementById('custPayment').value;
  const box = document.getElementById('checkoutPaymentBox');
  if (!box) return;

  if (method === 'COD') {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }

  const channels = getFilteredChannelsForMethod(method);
  if (!channels.length) {
    box.style.display = 'block';
    box.innerHTML = `<div class="payment-instruction-title">${dict.payBank} / ${dict.payWallet}</div><div class="pay-channel-meta">${dict.noOrders}</div>`;
    return;
  }

  if (!channels.some((c) => c.id === selectedCheckoutChannelId)) {
    selectedCheckoutChannelId = channels[0].id;
  }

  const activeCh = channels.find((c) => c.id === selectedCheckoutChannelId) || channels[0];
  const qrSrc = normalizeMediaUrl(activeCh.qrUrl, '');
  const rawEsc = String(activeCh.qrUrl || '').replace(/'/g, "\\'");

  box.style.display = 'block';
  box.innerHTML = `
    <div class="payment-instruction-title">
      ${method === 'BANK' ? '📲 ' + dict.payBank : '💳 ' + dict.payWallet}
    </div>
    <div class="channel-select-list">
      ${channels
        .map(
          (ch) => `
            <button type="button" class="channel-option-btn ${ch.id === activeCh.id ? 'active' : ''}" onclick="selectCheckoutChannel('${ch.id}')">
              <div style="font-weight:700;word-break:break-word;">${ch.name}</div>
              <div style="color:var(--muted);word-break:break-word;">${ch.account}</div>
            </button>
          `
        )
        .join('')}
    </div>
    <div class="channel-detail-card">
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div>
          <div style="font-weight:800;font-size:14px;word-break:break-word;">${activeCh.name}</div>
          <div style="font-size:13px;font-weight:700;color:var(--text);word-break:break-word;">${activeCh.account}</div>
          <div style="font-size:12.5px;color:var(--muted);word-break:break-word;">${activeCh.holder || ''}</div>
        </div>
        <div>
          <button type="button" class="btn-copy" onclick="copyContactValue('${activeCh.account}')">Copy ${activeCh.account}</button>
        </div>
      </div>
      ${
        qrSrc
          ? `
            <div class="qr-display-wrap">
              <img src="${qrSrc}" alt="${activeCh.name}" onerror="handleSmartImageError(this, '${rawEsc}')" />
              <span style="font-size:11.5px;color:var(--muted);text-align:center;word-break:break-word;">QR Code — ${activeCh.name}</span>
            </div>
          `
          : ''
      }
      ${activeCh.note ? `<div style="font-size:12.5px;color:var(--muted);word-break:break-word;">${activeCh.note}</div>` : ''}
    </div>
  `;
}

function onCourierChange() {
  const sel = document.getElementById('custCourier');
  const valEl = document.getElementById('checkoutCourierVal');
  if (sel && valEl) valEl.textContent = sel.value;
}

function buildWhatsAppOrderUrl(order) {
  const lines = (order.items || []).map(
    (item) => `• ${item.qty}x ${item.name} — ${formatPrice(item.price * item.qty)}`
  );

  const text = [
    `🛒 *ຄຳສັ່ງຊື້ໃໝ່: ${order.id}*`,
    `ເວລາ: ${order.createdAt}`,
    `────────────────────`,
    `ຊື່ລູກຄ້າ: ${order.customer.name}`,
    `ເບີໂທ: ${order.customer.phone}`,
    `ບໍລິສັດຂົນສົ່ງ: ${order.customer.courier || '-'}`,
    `ທີ່ຢູ່: ${order.customer.address}`,
    `ການຊຳລະ: ${order.customer.paymentMethod}${order.customer.paymentChannel ? ' (' + order.customer.paymentChannel + ')' : ''}`,
    `────────────────────`,
    `*ລາຍການສິນຄ້າ:*`,
    ...lines,
    `────────────────────`,
    `ຍອດສິນຄ້າ: ${formatPrice(order.subtotal)}`,
    `ສ່ວນຫຼຸດ: -${formatPrice(order.discount)}`,
    `ຄ່າຈັດສົ່ງ: ${formatPrice(order.shipping || 0)}`,
    `*ຍອດຊຳລະທັງໝົດ: ${formatPrice(order.total)}*`
  ].join('\n');

  return `https://wa.me/${STORE_WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = state.lang === 'lo' ? 'lo' : state.lang;
  document.getElementById('langSelect').value = state.lang;
  document.getElementById('topbarText').textContent = dict.topbar;
  document.getElementById('brandSub').textContent = dict.brandSub;
  document.getElementById('adminToggleBtn').textContent = isAdmin ? dict.adminLogout : dict.adminLogin;
  document.getElementById('addProdBtnLabel').textContent = dict.addProdBtn;
  document.getElementById('addPayChannelBtnLabel').textContent = dict.addPayChannelBtn;
  document.getElementById('syncProdBtnLabel').textContent = dict.syncProdBtn;
  document.getElementById('ordersBtnLabel').textContent = dict.ordersBtn;
  document.getElementById('cartBtnLabel').textContent = dict.cartBtn;
  document.getElementById('heroPill').textContent = dict.heroPill;
  document.getElementById('heroTitle').textContent = dict.heroTitle;
  document.getElementById('heroDesc').textContent = dict.heroDesc;
  document.getElementById('heroShopCta').textContent = dict.heroShopCta;
  document.getElementById('heroPromoCta').textContent = dict.heroPromoCta;
  document.getElementById('stat1').textContent = dict.stat1;
  document.getElementById('stat2').textContent = dict.stat2;
  document.getElementById('stat3').textContent = dict.stat3;
  document.getElementById('stat4').textContent = dict.stat4;
  document.getElementById('searchInput').placeholder = dict.searchPlaceholder;
  document.getElementById('sortFeatured').textContent = dict.sortFeatured;
  document.getElementById('sortPriceAsc').textContent = dict.sortPriceAsc;
  document.getElementById('sortPriceDesc').textContent = dict.sortPriceDesc;
  document.getElementById('sortRating').textContent = dict.sortRating;
  document.getElementById('cartDrawerTitle').textContent = dict.cartTitle;
  document.getElementById('applyPromoBtn').textContent = dict.applyPromo;
  document.getElementById('promoRuleNote').textContent = dict.promoRuleNote;
  document.getElementById('subtotalLabel').textContent = dict.subtotal;
  document.getElementById('discountLabel').textContent = dict.discount;
  document.getElementById('shippingLabel').textContent = dict.shipping;
  document.getElementById('totalLabel').textContent = dict.total;
  document.getElementById('checkoutBtn').textContent = dict.checkoutBtn;
  document.getElementById('addProdModalTitle').textContent = editingProductId
    ? dict.editProdModalTitle
    : dict.addProdModalTitle;
  document.getElementById('lblProdName').textContent = dict.lblProdName;
  document.getElementById('lblProdPrice').textContent = dict.lblProdPrice;
  document.getElementById('lblProdCategory').textContent = dict.lblProdCategory;
  document.getElementById('optCatElec').textContent = dict.cats.electronics;
  document.getElementById('optCatAcc').textContent = dict.cats.accessories;
  document.getElementById('optCatHome').textContent = dict.cats.home;
  document.getElementById('lblProdBadge').textContent = dict.lblProdBadge;
  document.getElementById('lblProdRating').textContent = dict.lblProdRating;
  document.getElementById('lblProdImg').textContent = dict.lblProdImg;
  document.getElementById('lblProdDesc').textContent = dict.lblProdDesc;
  document.getElementById('saveProdBtn').textContent = dict.saveProdBtn;
  document.getElementById('clearCustomProdBtn').textContent = dict.clearCustomProdBtn;

  document.getElementById('adminPayPanelTitle').textContent = dict.adminPayPanelTitle;
  document.getElementById('adminPayAddBtnLabel').textContent = dict.adminPayAddBtn;
  document.getElementById('payChannelModalTitle').textContent = editingPayChannelId
    ? dict.payChannelEditTitle
    : dict.payChannelAddTitle;
  document.getElementById('lblPayChannelType').textContent = dict.lblPayChannelType;
  document.getElementById('optPayTypeQr').textContent = dict.optPayTypeQr;
  document.getElementById('optPayTypeWallet').textContent = dict.optPayTypeWallet;
  document.getElementById('lblPayChannelName').textContent = dict.lblPayChannelName;
  document.getElementById('lblPayChannelAccount').textContent = dict.lblPayChannelAccount;
  document.getElementById('lblPayChannelHolder').textContent = dict.lblPayChannelHolder;
  document.getElementById('lblPayChannelQrUrl').textContent = dict.lblPayChannelQrUrl;
  document.getElementById('lblPayChannelQrFile').textContent = dict.lblPayChannelQrFile;
  document.getElementById('lblPayChannelNote').textContent = dict.lblPayChannelNote;
  document.getElementById('savePayChannelBtn').textContent = dict.savePayChannelBtn;

  document.getElementById('checkoutTitle').textContent = dict.checkoutTitle;
  document.getElementById('lblName').textContent = dict.lblName;
  document.getElementById('lblPhone').textContent = dict.lblPhone;
  document.getElementById('lblGoogleEmail').textContent = dict.lblGoogleEmail;
  document.getElementById('lblCourier').textContent = dict.lblCourier;
  document.getElementById('lblAddress').textContent = dict.lblAddress;
  document.getElementById('lblPayment').textContent = dict.lblPayment;
  document.getElementById('payCod').textContent = dict.payCod;
  document.getElementById('payBank').textContent = dict.payBank;
  document.getElementById('payWallet').textContent = dict.payWallet;
  document.getElementById('checkoutCourierLabel').textContent = dict.checkoutCourierLabel;
  document.getElementById('confirmOrderBtn').textContent = dict.confirmOrderBtn;
  document.getElementById('ordersModalTitle').textContent = dict.ordersModalTitle;
  document.getElementById('contactTitle').textContent = dict.contactTitle;
  document.getElementById('contactDesc').textContent = dict.contactDesc;
  document.getElementById('contactOwnerLabel').textContent = dict.contactOwnerLabel;
  document.getElementById('contactWaLabel').textContent = dict.contactWaLabel;
  document.getElementById('contactPhoneLabel').textContent = dict.contactPhoneLabel;
  document.getElementById('contactEmailLabel').textContent = dict.contactEmailLabel;
  document.getElementById('footerNote').textContent = dict.footerNote;
  document.getElementById('promoInput').value = state.promoCode;

  onCourierChange();
  renderCategories();
  renderProducts();
  if (activeProductId) renderProductPage(activeProductId);
  renderAdminPaymentChannels();
  renderCheckoutPaymentDetails();
  renderCart();
  updateBadges();
}

function renderCategories() {
  const cats = t().cats;
  const container = document.getElementById('categoryList');
  container.innerHTML = Object.entries(cats)
    .map(([key, label]) => `
      <button class="cat-btn ${state.category === key ? 'active' : ''}" onclick="selectCategory('${key}')">
        ${label}
      </button>
    `)
    .join('');
}

function selectCategory(cat) {
  state.category = cat;
  renderCategories();
  renderProducts();
}

function resetFilters() {
  state.category = 'all';
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'featured';
  renderCategories();
  renderProducts();
}

function getProductText(prod) {
  return prod.i18n[state.lang] || prod.i18n.lo || prod.i18n.en;
}

function renderProducts() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const sort = document.getElementById('sortSelect').value;
  const dict = t();
  const catalog = getAllProducts();

  let list = catalog.filter((p) => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const txt = getProductText(p);
    const matchSearch =
      !q ||
      txt.name.toLowerCase().includes(q) ||
      txt.desc.toLowerCase().includes(q) ||
      (dict.cats[p.category] || '').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById('productGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="empty">${dict.emptyProducts}</div>`;
    return;
  }

  const fallbackImg = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  grid.innerHTML = list
    .map((p) => {
      const txt = getProductText(p);
      const isCustom = state.customProducts.some((c) => c.id === p.id);
      const imgUrl = normalizeMediaUrl(p.img, fallbackImg);
      const rawEsc = String(p.img || '').replace(/'/g, "\\'");
      return `
        <article class="card">
          <div class="card-media" onclick="navigateToProductPage('${p.id}')">
            <img src="${imgUrl}" alt="${txt.name}" loading="lazy" onerror="handleSmartImageError(this, '${rawEsc}', '${fallbackImg}')" />
            ${p.badge ? `<span class="card-tag">${p.badge}</span>` : ''}
          </div>
          <div class="card-body">
            <div class="card-cat">${dict.cats[p.category] || p.category}</div>
            <h3 class="card-title" onclick="navigateToProductPage('${p.id}')">${txt.name}</h3>
            <p class="card-desc">${txt.desc}</p>
            <div class="card-meta">
              <span class="price">${formatPrice(p.price)}</span>
              <span class="rating">★ ${Number(p.rating || 5).toFixed(1)}</span>
            </div>
            <div class="card-actions">
              <button class="btn-add" onclick="addToCart('${p.id}')">${dict.addToCart}</button>
              <button class="btn-view" onclick="navigateToProductPage('${p.id}')">${dict.quickView}</button>
            </div>
            ${isCustom ? `
              <div class="admin-card-actions">
                <button class="btn-admin-edit" onclick="editCustomProduct('${p.id}')">✏️ ${dict.editProdBtn}</button>
                <button class="btn-admin-del" onclick="deleteCustomProduct('${p.id}')">🗑 ${dict.delProdBtn}</button>
              </div>
            ` : ''}
          </div>
        </article>
      `;
    })
    .join('');
}

function openAddProductModal() {
  if (!requireAdmin()) return;
  editingProductId = null;
  document.getElementById('addProdModalTitle').textContent = t().addProdModalTitle;
  document.getElementById('addProductForm').reset();
  document.getElementById('prodRating').value = '5';
  document.getElementById('addProductModalBackdrop').classList.add('open');
}

function closeAddProductModal() {
  editingProductId = null;
  document.getElementById('addProductModalBackdrop').classList.remove('open');
}

function editCustomProduct(id) {
  if (!requireAdmin()) return;
  const target = state.customProducts.find((p) => p.id === id);
  if (!target) return;
  const txt = getProductText(target);
  editingProductId = id;
  document.getElementById('addProdModalTitle').textContent = t().editProdModalTitle;
  document.getElementById('prodName').value = txt.name;
  document.getElementById('prodPrice').value = target.price;
  document.getElementById('prodCategory').value = target.category;
  document.getElementById('prodBadge').value = target.badge || '';
  document.getElementById('prodRating').value = String(target.rating ?? 5);
  document.getElementById('prodImg').value = target.img || '';
  document.getElementById('prodDesc').value = txt.desc;
  document.getElementById('addProductModalBackdrop').classList.add('open');
}

function deleteCustomProduct(id) {
  if (!requireAdmin()) return;
  state.customProducts = state.customProducts.filter((p) => p.id !== id);
  saveState();
  renderProducts();
  renderCart();
  if (activeProductId === id) {
    navigateToCatalog(false);
  } else if (activeProductId) {
    renderProductPage(activeProductId);
  }
  showToast(t().toastProdDeleted);
}

async function submitNewProduct(e) {
  e.preventDefault();
  if (!requireAdmin()) return;

  const name = document.getElementById('prodName').value.trim();
  const price = Number(document.getElementById('prodPrice').value || 0);
  const category = document.getElementById('prodCategory').value;
  const badge = (document.getElementById('prodBadge').value || 'NEW').trim();
  const rating = Number(document.getElementById('prodRating').value || 5);
  const rawImg = (document.getElementById('prodImg').value || '').trim();
  const img =
    normalizeMediaUrl(rawImg, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80');
  const desc = document.getElementById('prodDesc').value.trim();

  if (editingProductId) {
    const updatedId = editingProductId;
    state.customProducts = state.customProducts.map((p) => {
      if (p.id !== updatedId) return p;
      return {
        ...p,
        category,
        price,
        rating,
        badge,
        img,
        i18n: {
          lo: { name, desc },
          th: { name, desc },
          vi: { name, desc },
          en: { name, desc }
        }
      };
    });
    saveState();
    renderProducts();
    renderCart();
    if (activeProductId === updatedId) renderProductPage(updatedId);
    closeAddProductModal();
    document.getElementById('addProductForm').reset();
    showToast(t().toastProdUpdated);
    return;
  }

  const newProd = {
    id: `custom-${Date.now()}`,
    category,
    price,
    rating,
    badge,
    img,
    i18n: {
      lo: { name, desc },
      th: { name, desc },
      vi: { name, desc },
      en: { name, desc }
    }
  };

  state.customProducts.unshift(newProd);
  saveState();
  renderProducts();
  closeAddProductModal();
  document.getElementById('addProductForm').reset();
  showToast(t().toastProdAdded);

  if (GAS_ORDER_WEBHOOK_URL) {
    try {
      await fetch(GAS_ORDER_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_product',
          adminPin: ADMIN_PIN,
          product: {
            id: newProd.id,
            category: newProd.category,
            price: newProd.price,
            rating: newProd.rating,
            badge: newProd.badge,
            img: newProd.img,
            name,
            desc
          }
        })
      });
    } catch (err) {
      console.warn('Could not sync new product to sheet:', err);
    }
  }
}

function clearCustomProducts() {
  if (!requireAdmin()) return;
  const wasCustomActive = state.customProducts.some((p) => p.id === activeProductId);
  state.customProducts = [];
  saveState();
  renderProducts();
  renderCart();
  if (wasCustomActive) navigateToCatalog(false);
  else if (activeProductId) renderProductPage(activeProductId);
  closeAddProductModal();
  showToast(t().toastProdCleared);
}

async function fetchProductsFromGoogleSheet(notify = false) {
  if (!GAS_ORDER_WEBHOOK_URL) return;
  try {
    const res = await fetch(`${GAS_ORDER_WEBHOOK_URL}?action=products&_=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === 'ok' && Array.isArray(data.products)) {
      state.remoteProducts = data.products;
      renderProducts();
      renderCart();
      if (activeProductId) renderProductPage(activeProductId);
      if (notify) showToast(t().toastSynced);
    }
  } catch (err) {
    console.warn('Could not fetch products from Google Sheets:', err);
  }
}

function addToCart(id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveState();
  renderCart();
  updateBadges();
  showToast(t().toastAdded);
}

function changeQty(id, delta) {
  const idx = state.cart.findIndex((item) => item.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveState();
  renderCart();
  updateBadges();
}

function computeTotals() {
  const catalog = getAllProducts();
  const subtotal = state.cart.reduce((sum, item) => {
    const prod = catalog.find((p) => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);
  const discount = state.promoCode === PROMO_CODE ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const shipping = 0;
  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, discount, shipping, total };
}

function renderCart() {
  const dict = t();
  const container = document.getElementById('cartItemsContainer');
  const catalog = getAllProducts();
  const fallbackImg = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  if (!state.cart.length) {
    container.innerHTML = `<div class="empty" style="padding:36px 12px;">${dict.emptyCart}</div>`;
  } else {
    container.innerHTML = state.cart
      .map((item) => {
        const p = catalog.find((prod) => prod.id === item.id);
        if (!p) return '';
        const txt = getProductText(p);
        const imgUrl = normalizeMediaUrl(p.img, fallbackImg);
        return `
          <div class="cart-item">
            <img src="${imgUrl}" alt="${txt.name}" />
            <div>
              <div class="cart-item-title">${txt.name}</div>
              <div class="cart-item-price">${formatPrice(p.price * item.qty)}</div>
              <div class="qty-box">
                <button type="button" onclick="changeQty('${p.id}', -1)">−</button>
                <span>${item.qty}</span>
                <button type="button" onclick="changeQty('${p.id}', 1)">+</button>
              </div>
            </div>
            <button class="btn-close" onclick="changeQty('${p.id}', -${item.qty})" aria-label="Remove item">🗑</button>
          </div>
        `;
      })
      .join('');
  }

  const { subtotal, discount, shipping, total } = computeTotals();
  document.getElementById('subtotalVal').textContent = formatPrice(subtotal);
  document.getElementById('discountVal').textContent = `-${formatPrice(discount)}`;
  document.getElementById('shippingVal').textContent = shipping === 0 ? dict.freeShipping : formatPrice(shipping);
  document.getElementById('totalVal').textContent = formatPrice(total);
}

function applyPromoCode() {
  const raw = (document.getElementById('promoInput').value || '').trim().toUpperCase();
  if (raw === PROMO_CODE) {
    const deviceId = getOrCreateDeviceId();
    if (hasClaimedPromoInCurrentBatch({ deviceId })) {
      state.promoCode = '';
      saveState();
      renderCart();
      showToast(t().toastPromoAlreadyUsed);
      return;
    }
    state.promoCode = PROMO_CODE;
    saveState();
    renderCart();
    showToast(t().toastPromoOk);
  } else if (!raw) {
    state.promoCode = '';
    saveState();
    renderCart();
  } else {
    showToast(t().toastPromoErr);
  }
}

function applyPromoPreset() {
  const deviceId = getOrCreateDeviceId();
  if (hasClaimedPromoInCurrentBatch({ deviceId })) {
    openCart();
    showToast(t().toastPromoAlreadyUsed);
    return;
  }
  state.promoCode = PROMO_CODE;
  document.getElementById('promoInput').value = PROMO_CODE;
  saveState();
  renderCart();
  openCart();
  showToast(t().toastPromoOk);
}

function openCart() {
  document.getElementById('cartBackdrop').classList.add('open');
}

function closeCart() {
  document.getElementById('cartBackdrop').classList.remove('open');
}

function openCheckoutModal() {
  if (!state.cart.length) {
    showToast(t().toastCartEmpty);
    return;
  }
  const { total } = computeTotals();
  document.getElementById('checkoutTotalLabel').textContent = t().total;
  document.getElementById('checkoutTotalVal').textContent = formatPrice(total);
  onCourierChange();
  renderCheckoutPaymentDetails();
  closeCart();
  document.getElementById('checkoutModalBackdrop').classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModalBackdrop').classList.remove('open');
}

async function dispatchOrderToWebhook(order) {
  if (!GAS_ORDER_WEBHOOK_URL) return;
  try {
    await fetch(GAS_ORDER_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...order,
        storeContact: STORE_CONTACT
      })
    });
  } catch (err) {
    console.error('Order webhook error:', err);
  }
}

async function submitOrder(e) {
  e.preventDefault();
  if (!state.cart.length) {
    showToast(t().toastCartEmpty);
    return;
  }

  const custName = document.getElementById('custName').value.trim();
  const custPhone = document.getElementById('custPhone').value.trim();
  const custGoogleEmail = document.getElementById('custGoogleEmail').value.trim();
  const deviceId = getOrCreateDeviceId();
  const clientIp = await getClientIpSafe();

  let { subtotal, discount, shipping, total } = computeTotals();
  let appliedPromoCode = state.promoCode;

  if (appliedPromoCode === PROMO_CODE) {
    const localBlocked = hasClaimedPromoInCurrentBatch({
      name: custName,
      phone: custPhone,
      googleEmail: custGoogleEmail,
      deviceId,
      ip: clientIp
    });

    const serverCheck = localBlocked
      ? { eligible: false }
      : await checkPromoClaimOnServer({
          name: custName,
          phone: custPhone,
          googleEmail: custGoogleEmail,
          deviceId,
          ip: clientIp
        });

    if (!serverCheck.eligible) {
      discount = 0;
      total = Math.max(0, subtotal - discount + shipping);
      appliedPromoCode = '';
      showToast(t().toastPromoAlreadyUsed);
    } else {
      recordLocalPromoClaim({
        campaignId: ACTIVE_PROMO_CAMPAIGN_ID,
        normName: normalizeNameKey(custName),
        normPhone: normalizePhoneKey(custPhone),
        normEmail: normalizeEmailKey(custGoogleEmail),
        deviceId,
        ip: clientIp,
        claimedAt: new Date().toISOString()
      });
    }
  }

  const catalog = getAllProducts();
  const items = state.cart.map((item) => {
    const p = catalog.find((prod) => prod.id === item.id);
    const txt = p ? getProductText(p) : { name: item.id };
    return {
      id: item.id,
      name: txt.name,
      qty: item.qty,
      price: p ? p.price : 0
    };
  });

  const paymentMethod = document.getElementById('custPayment').value;
  const courier = document.getElementById('custCourier').value;
  const channels = getFilteredChannelsForMethod(paymentMethod);
  const activeChannel = channels.find((c) => c.id === selectedCheckoutChannelId) || channels[0];

  const order = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toLocaleString(),
    currency: 'LAK',
    campaignId: ACTIVE_PROMO_CAMPAIGN_ID,
    promoCode: appliedPromoCode,
    promoMeta: {
      deviceId,
      googleEmail: custGoogleEmail,
      ip: clientIp
    },
    customer: {
      name: custName,
      phone: custPhone,
      googleEmail: custGoogleEmail,
      courier,
      address: document.getElementById('custAddress').value.trim(),
      paymentMethod,
      paymentChannel: paymentMethod !== 'COD' && activeChannel ? `${activeChannel.name} (${activeChannel.account})` : ''
    },
    items,
    subtotal,
    discount,
    shipping,
    total,
    status: 'NEW'
  };

  state.orders.unshift(order);
  state.cart = [];
  state.promoCode = '';
  saveState();
  renderCart();
  updateBadges();
  closeCheckoutModal();
  document.getElementById('checkoutForm').reset();

  await dispatchOrderToWebhook(order);
  showToast(t().toastOrderOk);
  openOrdersModal();
}

async function cancelCustomerOrder(orderId) {
  const dict = t();
  const target = state.orders.find((o) => o.id === orderId);
  if (!target) return;

  const confirmed = confirm(`${dict.confirmCancelOrder} (${orderId})`);
  if (!confirmed) return;

  state.orders = state.orders.filter((o) => o.id !== orderId);
  saveState();
  updateBadges();
  openOrdersModal();
  showToast(`${dict.toastOrderCancelled} (${orderId})`);

  if (GAS_ORDER_WEBHOOK_URL) {
    try {
      await fetch(GAS_ORDER_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'cancel_order',
          orderId: target.id,
          customer: target.customer,
          total: target.total,
          cancelledAt: new Date().toISOString()
        })
      });
    } catch (err) {
      console.warn('Could not notify order cancellation:', err);
    }
  }
}

function openOrdersModal() {
  const dict = t();
  const container = document.getElementById('ordersListContainer');
  if (!state.orders.length) {
    container.innerHTML = `<div class="empty" style="padding:32px 12px;">${dict.noOrders}</div>`;
  } else {
    container.innerHTML = state.orders
      .map((ord) => {
        const waUrl = buildWhatsAppOrderUrl(ord);
        return `
          <div class="order-card">
            <div class="order-top">
              <strong>${ord.id}</strong>
              <span class="status-pill">${ord.status || 'NEW'}</span>
            </div>
            <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">${ord.createdAt} • ${ord.customer.name} (${ord.customer.phone})</div>
            <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;">
              ${dict.lblCourier}: <strong>${ord.customer.courier || '-'}</strong> • ${ord.customer.paymentMethod}${ord.customer.paymentChannel ? ' (' + ord.customer.paymentChannel + ')' : ''}
            </div>
            <div style="font-size:13px;margin-bottom:8px;">
              ${ord.items.map((i) => `<div>• ${i.qty}x ${i.name} — ${formatPrice(i.price * i.qty)}</div>`).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;">
              <span>${dict.total}</span>
              <span>${formatPrice(ord.total)}</span>
            </div>
            <a class="wa-link-btn" href="${waUrl}" target="_blank" rel="noopener noreferrer">
              <span>💬</span>
              <span>${dict.sendWhatsAppBtn}</span>
            </a>
            <button type="button" class="btn-cancel-order" onclick="cancelCustomerOrder('${ord.id}')">
              🗑 ${dict.cancelOrderBtn}
            </button>
          </div>
        `;
      })
      .join('');
  }
  document.getElementById('ordersModalBackdrop').classList.add('open');
}

function closeOrdersModal() {
  document.getElementById('ordersModalBackdrop').classList.remove('open');
}

function updateBadges() {
  const cartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = cartQty;
  document.getElementById('ordersCount').textContent = state.orders.length;
}

function handleBackdropClick(e, id, closeFn) {
  if (e.target.id === id) closeFn();
}

document.getElementById('langSelect').addEventListener('change', (e) => {
  state.lang = e.target.value;
  saveState();
  applyTranslations();
  syncAdminUI();
});

window.addEventListener('hashchange', syncRouteView);

applyTranslations();
syncAdminUI();
syncRouteView();
syncAllFromGoogleSheet(false);
