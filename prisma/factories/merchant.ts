import {
  MerchantRole,
  MerchantStatus,
  MerchantType,
  Prisma,
} from "@/app/generated/prisma/client";

export type MerchantSeedEntry = {
  id: string;
  slug: string;
  name: string;
  description: string;
  logoUrl?: string;
  bannerUrl?: string;
  type: MerchantType;
  status: MerchantStatus;
  pausedDaysFromNow?: number;
};

export const MERCHANT_SEEDS: MerchantSeedEntry[] = [
  // ── A. OFFICIAL ACTIVE (3) ─────────────────────────────────────────────
  {
    id: "mrc-goodgoods-official",
    slug: "goodgoods-official",
    name: "GoodGoods Official Store",
    description:
      "Toko resmi GoodGoods. Hadirkan produk original pilihan dari berbagai kategori dengan jaminan kualitas dan keaslian 100%.",
    logoUrl: "https://placehold.co/200x200?text=GG+Official",
    bannerUrl: "https://placehold.co/1200x300?text=GoodGoods+Official",
    type: "OFFICIAL",
    status: "ACTIVE",
  },
  {
    id: "mrc-techzone-official",
    slug: "techzone-official",
    name: "TechZone Official",
    description:
      "Distributor resmi produk elektronik & gadget terkemuka. Garansi resmi, pengiriman cepat, layanan purna jual terpercaya.",
    logoUrl: "https://placehold.co/200x200?text=TechZone",
    bannerUrl: "https://placehold.co/1200x300?text=TechZone+Official",
    type: "OFFICIAL",
    status: "ACTIVE",
  },
  {
    id: "mrc-beautyhaul-official",
    slug: "beautyhaul-official",
    name: "BeautyHaul Official",
    description:
      "Official store untuk produk kecantikan dan perawatan kulit. Produk asli, BPOM terdaftar, dikirim dari gudang berpendingin.",
    logoUrl: "https://placehold.co/200x200?text=BeautyHaul",
    bannerUrl: "https://placehold.co/1200x300?text=BeautyHaul+Official",
    type: "OFFICIAL",
    status: "ACTIVE",
  },

  // ── B. OFFICIAL SUSPENDED (1) ──────────────────────────────────────────
  {
    id: "mrc-freshmarket-official",
    slug: "freshmarket-official",
    name: "FreshMarket Official",
    description:
      "Toko resmi FreshMarket untuk kebutuhan sembako dan produk segar. Saat ini sedang dalam peninjauan administrasi.",
    logoUrl: "https://placehold.co/200x200?text=FreshMarket",
    bannerUrl: "https://placehold.co/1200x300?text=FreshMarket",
    type: "OFFICIAL",
    status: "SUSPENDED",
  },

  // ── C. REGULAR ACTIVE (6) ──────────────────────────────────────────────
  {
    id: "mrc-jaya-elektronik",
    slug: "toko-jaya-elektronik",
    name: "Toko Jaya Elektronik",
    description:
      "Spesialis elektronik konsumen & aksesori komputer. Melayani pembeli sejak 2015 dengan ribuan produk pilihan.",
    logoUrl: "https://placehold.co/200x200?text=Jaya+Elekt",
    type: "REGULAR",
    status: "ACTIVE",
  },
  {
    id: "mrc-rumah-cantik",
    slug: "rumah-cantik",
    name: "Rumah Cantik Beauty",
    description:
      "Perawatan kecantikan harian dengan harga terjangkau. Kulit sehat & cerah dimulai dari sini!",
    logoUrl: "https://placehold.co/200x200?text=Rumah+Cantik",
    type: "REGULAR",
    status: "ACTIVE",
  },
  {
    id: "mrc-dapur-mama",
    slug: "dapur-mama",
    name: "Dapur Mama",
    description:
      "Produk makanan & minuman UMKM lokal berkualitas. Bumbu, kopi, teh, dan cemilan lezat langsung dari produsen.",
    logoUrl: "https://placehold.co/200x200?text=Dapur+Mama",
    type: "REGULAR",
    status: "ACTIVE",
  },
  {
    id: "mrc-gadget-murah",
    slug: "gadget-murah-jakarta",
    name: "Gadget Murah Jakarta",
    description:
      "Gadget & aksesoris HP dengan harga grosir. Stok lengkap, pengiriman same-day ke seluruh Jabodetabek.",
    logoUrl: "https://placehold.co/200x200?text=Gadget+Murah",
    type: "REGULAR",
    status: "ACTIVE",
  },
  {
    id: "mrc-fashion-kita",
    slug: "fashion-kita",
    name: "Fashion Kita",
    description:
      "Pakaian trendi untuk pria dan wanita. Update koleksi setiap minggu sesuai tren lokal.",
    logoUrl: "https://placehold.co/200x200?text=Fashion+Kita",
    type: "REGULAR",
    status: "ACTIVE",
    pausedDaysFromNow: 3,
  },
  {
    id: "mrc-outdoor-adventure",
    slug: "outdoor-adventure",
    name: "Outdoor Adventure ID",
    description:
      "Perlengkapan hiking, camping, dan olahraga outdoor. Gear terpercaya untuk petualangan kamu.",
    logoUrl: "https://placehold.co/200x200?text=Outdoor+ID",
    type: "REGULAR",
    status: "ACTIVE",
  },

  // ── D. REGULAR PENDING_REVIEW (1) ──────────────────────────────────────
  {
    id: "mrc-toko-baru",
    slug: "toko-baru-registrasi",
    name: "Toko Baru Registrasi",
    description:
      "Seller baru yang sedang dalam proses verifikasi GoodGoods. Nantikan produk kami segera!",
    type: "REGULAR",
    status: "PENDING_REVIEW",
  },

  // ── E. REGULAR REJECTED (1) ────────────────────────────────────────────
  {
    id: "mrc-toko-ditolak",
    slug: "toko-ditolak",
    name: "Toko Ditolak",
    description: "Pendaftaran ditolak karena dokumen tidak lengkap.",
    type: "REGULAR",
    status: "REJECTED",
  },

  // ── F. CLOSED (1) ──────────────────────────────────────────────────────
  {
    id: "mrc-tutup-permanen",
    slug: "toko-tutup-permanen",
    name: "Toko Tutup Permanen",
    description: "Merchant ini telah menutup tokonya secara permanen.",
    type: "REGULAR",
    status: "CLOSED",
  },

  // ── G. Multi-Staff ACTIVE (1) ──────────────────────────────────────────
  {
    id: "mrc-seller-multi-staff",
    slug: "seller-multi-staff",
    name: "Seller Multi Staff",
    description:
      "Toko kolaboratif dengan tim penjual berpengalaman. Melayani pembeli dengan cepat berkat sistem manajemen toko terpadu.",
    logoUrl: "https://placehold.co/200x200?text=Multi+Staff",
    bannerUrl: "https://placehold.co/1200x300?text=Seller+Multi+Staff",
    type: "REGULAR",
    status: "ACTIVE",
  },

  // ── H. Paused but functional (1) ──────────────────────────────────────
  {
    id: "mrc-toko-paused",
    slug: "toko-paused-sementara",
    name: "Toko Paused Sementara",
    description:
      "Toko kami sedang libur stok. Akan kembali berjualan dalam waktu dekat.",
    type: "REGULAR",
    status: "ACTIVE",
    pausedDaysFromNow: 7,
  },
];

export const ACTIVE_MERCHANT_IDS = MERCHANT_SEEDS.filter(
  (m) => m.status === "ACTIVE"
).map((m) => m.id);

export function makeMerchants(
  now: Date = new Date()
): Prisma.MerchantCreateManyInput[] {
  return MERCHANT_SEEDS.map((m) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    description: m.description,
    logoUrl: m.logoUrl ?? null,
    bannerUrl: m.bannerUrl ?? null,
    type: m.type,
    status: m.status,
    ordersPausedUntil: m.pausedDaysFromNow
      ? new Date(now.getTime() + m.pausedDaysFromNow * 24 * 60 * 60 * 1000)
      : null,
  }));
}

type WarehouseInput = {
  id: string;
  merchantId: string;
  label: string;
  contactName: string;
  phone: string;
  street: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  shippingAreaCode: string;
  latitude?: number;
  longitude?: number;
  isDefault: boolean;
  isActive: boolean;
};

export function makeWarehouse(
  input: WarehouseInput
): Prisma.WarehouseCreateManyInput {
  return {
    ...input,
    latitude: input.latitude ?? null,
    longitude: input.longitude ?? null,
  };
}

export function makeWarehouses(): Prisma.WarehouseCreateManyInput[] {
  return [
    makeWarehouse({
      id: "wh-goodgoods-official-1",
      merchantId: "mrc-goodgoods-official",
      label: "Gudang Utama Jakarta",
      contactName: "Admin GoodGoods",
      phone: "02112345678",
      street: "Jl. Sudirman No. 1",
      province: "DKI Jakarta",
      city: "Jakarta Pusat",
      district: "Tanah Abang",
      postalCode: "10250",
      shippingAreaCode: "JKP",
      latitude: -6.2087634,
      longitude: 106.845599,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-techzone-official-1",
      merchantId: "mrc-techzone-official",
      label: "Gudang Tangerang",
      contactName: "Budi Santoso",
      phone: "02156789012",
      street: "Jl. M.H. Thamrin No. 12",
      province: "Banten",
      city: "Tangerang",
      district: "Karawaci",
      postalCode: "15115",
      shippingAreaCode: "TNG",
      latitude: -6.1781,
      longitude: 106.6328,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-beautyhaul-official-1",
      merchantId: "mrc-beautyhaul-official",
      label: "Gudang Depok",
      contactName: "Sari Dewi",
      phone: "02178901234",
      street: "Jl. Margonda Raya No. 45",
      province: "Jawa Barat",
      city: "Depok",
      district: "Beji",
      postalCode: "16424",
      shippingAreaCode: "DPK",
      latitude: -6.3728,
      longitude: 106.8342,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-freshmarket-official-1",
      merchantId: "mrc-freshmarket-official",
      label: "Gudang Bogor",
      contactName: "Andi Kusuma",
      phone: "02510000111",
      street: "Jl. Raya Bogor Km. 40",
      province: "Jawa Barat",
      city: "Bogor",
      district: "Bogor Tengah",
      postalCode: "16134",
      shippingAreaCode: "BGR",
      isDefault: false,
      isActive: false,
    }),
    makeWarehouse({
      id: "wh-jaya-elektronik-1",
      merchantId: "mrc-jaya-elektronik",
      label: "Gudang Bekasi Utama",
      contactName: "Andreas Jhon",
      phone: "08123456789",
      street: "Jl. Raya Bekasi No. 88",
      province: "Jawa Barat",
      city: "Bekasi",
      district: "Bekasi Timur",
      postalCode: "17111",
      shippingAreaCode: "BKS",
      latitude: -6.2383,
      longitude: 107.0008,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-rumah-cantik-1",
      merchantId: "mrc-rumah-cantik",
      label: "Gudang Bandung",
      contactName: "Rina Aprilia",
      phone: "02220011223",
      street: "Jl. Riau No. 21",
      province: "Jawa Barat",
      city: "Bandung",
      district: "Cibeunying Kaler",
      postalCode: "40115",
      shippingAreaCode: "BDG",
      latitude: -6.9019,
      longitude: 107.6192,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-dapur-mama-1",
      merchantId: "mrc-dapur-mama",
      label: "Gudang Yogyakarta",
      contactName: "Sri Wahyuni",
      phone: "02748889900",
      street: "Jl. Malioboro No. 7",
      province: "DI Yogyakarta",
      city: "Yogyakarta",
      district: "Gedongtengen",
      postalCode: "55271",
      shippingAreaCode: "YGY",
      latitude: -7.7956,
      longitude: 110.3695,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-gadget-murah-1",
      merchantId: "mrc-gadget-murah",
      label: "Gudang Jakarta Barat",
      contactName: "Kevin Halim",
      phone: "02156001122",
      street: "Jl. Daan Mogot No. 150",
      province: "DKI Jakarta",
      city: "Jakarta Barat",
      district: "Cengkareng",
      postalCode: "11730",
      shippingAreaCode: "JKB",
      latitude: -6.1559,
      longitude: 106.7376,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-gadget-murah-2",
      merchantId: "mrc-gadget-murah",
      label: "Gudang Surabaya",
      contactName: "Kevin Halim",
      phone: "03156001122",
      street: "Jl. Raya Darmo No. 22",
      province: "Jawa Timur",
      city: "Surabaya",
      district: "Wonokromo",
      postalCode: "60243",
      shippingAreaCode: "SBY",
      latitude: -7.2858,
      longitude: 112.7378,
      isDefault: false,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-fashion-kita-1",
      merchantId: "mrc-fashion-kita",
      label: "Gudang Solo",
      contactName: "Mega Putri",
      phone: "02717001234",
      street: "Jl. Slamet Riyadi No. 300",
      province: "Jawa Tengah",
      city: "Surakarta",
      district: "Laweyan",
      postalCode: "57141",
      shippingAreaCode: "SKA",
      latitude: -7.5758,
      longitude: 110.8243,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-outdoor-adventure-1",
      merchantId: "mrc-outdoor-adventure",
      label: "Gudang Malang",
      contactName: "Reza Ramadhan",
      phone: "03415558877",
      street: "Jl. Ijen No. 3",
      province: "Jawa Timur",
      city: "Malang",
      district: "Klojen",
      postalCode: "65119",
      shippingAreaCode: "MLG",
      latitude: -7.9654,
      longitude: 112.6325,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-toko-baru-1",
      merchantId: "mrc-toko-baru",
      label: "Gudang Sementara",
      contactName: "Calon Seller",
      phone: "08890001111",
      street: "Jl. Kemanggisan No. 5",
      province: "DKI Jakarta",
      city: "Jakarta Barat",
      district: "Palmerah",
      postalCode: "11480",
      shippingAreaCode: "JKB",
      isDefault: false,
      isActive: false,
    }),
    makeWarehouse({
      id: "wh-toko-ditolak-1",
      merchantId: "mrc-toko-ditolak",
      label: "Gudang Tidak Terpakai",
      contactName: "Seller Gagal",
      phone: "08100000000",
      street: "Jl. Contoh No. 1",
      province: "DKI Jakarta",
      city: "Jakarta Selatan",
      district: "Pancoran",
      postalCode: "12780",
      shippingAreaCode: "JKS",
      isDefault: false,
      isActive: false,
    }),
    makeWarehouse({
      id: "wh-tutup-permanen-1",
      merchantId: "mrc-tutup-permanen",
      label: "Gudang Lama (Tutup)",
      contactName: "Mantan Seller",
      phone: "08200000000",
      street: "Jl. Tutup No. 99",
      province: "Jawa Tengah",
      city: "Semarang",
      district: "Semarang Tengah",
      postalCode: "50132",
      shippingAreaCode: "SMG",
      isDefault: false,
      isActive: false,
    }),
    makeWarehouse({
      id: "wh-seller-multi-staff-1",
      merchantId: "mrc-seller-multi-staff",
      label: "Gudang Medan",
      contactName: "Direktur Multi Staff",
      phone: "06112345678",
      street: "Jl. Pemuda No. 17",
      province: "Sumatera Utara",
      city: "Medan",
      district: "Medan Baru",
      postalCode: "20153",
      shippingAreaCode: "MED",
      latitude: 3.5896,
      longitude: 98.6738,
      isDefault: true,
      isActive: true,
    }),
    makeWarehouse({
      id: "wh-toko-paused-1",
      merchantId: "mrc-toko-paused",
      label: "Gudang Makassar",
      contactName: "Pemilik Toko",
      phone: "04113334444",
      street: "Jl. Penghibur No. 8",
      province: "Sulawesi Selatan",
      city: "Makassar",
      district: "Ujung Pandang",
      postalCode: "90111",
      shippingAreaCode: "UPG",
      latitude: -5.1359,
      longitude: 119.4124,
      isDefault: true,
      isActive: true,
    }),
  ];
}

export function makeMerchantMembers(
  userPool: string[]
): Prisma.MerchantMemberCreateManyInput[] {
  const pick = (index: number) => userPool[index % userPool.length];
  const entries: {
    merchantId: string;
    userId: string;
    role: MerchantRole;
  }[] = [
    { merchantId: "mrc-goodgoods-official", userId: pick(0), role: "OWNER" },
    { merchantId: "mrc-techzone-official", userId: pick(1), role: "OWNER" },
    { merchantId: "mrc-techzone-official", userId: pick(2), role: "ADMIN" },
    { merchantId: "mrc-beautyhaul-official", userId: pick(3), role: "OWNER" },
    { merchantId: "mrc-freshmarket-official", userId: pick(4), role: "OWNER" },
    { merchantId: "mrc-jaya-elektronik", userId: pick(20), role: "OWNER" },
    { merchantId: "mrc-jaya-elektronik", userId: pick(5), role: "STAFF" },
    { merchantId: "mrc-rumah-cantik", userId: pick(6), role: "OWNER" },
    { merchantId: "mrc-dapur-mama", userId: pick(7), role: "OWNER" },
    { merchantId: "mrc-gadget-murah", userId: pick(8), role: "OWNER" },
    { merchantId: "mrc-fashion-kita", userId: pick(9), role: "OWNER" },
    { merchantId: "mrc-outdoor-adventure", userId: pick(10), role: "OWNER" },
    { merchantId: "mrc-toko-baru", userId: pick(11), role: "OWNER" },
    { merchantId: "mrc-toko-ditolak", userId: pick(12), role: "OWNER" },
    { merchantId: "mrc-tutup-permanen", userId: pick(13), role: "OWNER" },
    { merchantId: "mrc-seller-multi-staff", userId: pick(14), role: "OWNER" },
    { merchantId: "mrc-seller-multi-staff", userId: pick(15), role: "ADMIN" },
    { merchantId: "mrc-seller-multi-staff", userId: pick(16), role: "ADMIN" },
    { merchantId: "mrc-seller-multi-staff", userId: pick(17), role: "STAFF" },
    { merchantId: "mrc-seller-multi-staff", userId: pick(18), role: "STAFF" },
    { merchantId: "mrc-toko-paused", userId: pick(19), role: "OWNER" },
  ];

  return entries;
}
