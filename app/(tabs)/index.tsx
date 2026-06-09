import { getCollections, shopifyClient } from "@/services/shopify";
import { Ionicons } from "@expo/vector-icons";
import { type ComponentProps, useEffect, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  type ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_W } = Dimensions.get("window");

const HERO_DOT_SIZE = 8;
const HERO_DOT_GAP = 9;
const HERO_DOT_STEP = HERO_DOT_SIZE + HERO_DOT_GAP;

const COLORS = {
  blue: "#4b7fb9",
  blueMid: "#6C98C8",
  blueLight: "#D9E7EA",
  softBlue: "#D9E7EA",
  pink: "#E0938E",
  pinkAccent: "#E0938E",
  orange: "#F6B99F",
  orangeSoft: "#FCE9DD",
  cream: "#FFF8F1",
  white: "#FFFFFF",
  offWhite: "#FFF8F1",
  card: "#FFFCF8",
  border: "#F1DED6",
  textDark: "#0B1E42",
  textMid: "#4D5668",
  textLight: "#9A8F8B",
  sale: "#D65A50",
};

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/400x400?text=Image";
const CATEGORY_BG_COLORS = [
  "#FBE4E1",
  "#EAF3F4",
  "#FFF3EF",
  "#E8F4F4",
  "#F0E9FF",
  "#FFF6E5",
];

const FONT = Platform.select({ ios: "System", android: "Roboto" });

type IconName = ComponentProps<typeof Ionicons>["name"];

type HeroBannerItem = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  bg: string;
  softColor: string;
  accentColor: string;
  image: string;
};

type AgeCategory = {
  id: string;
  label: string;
  sub: string;
  bg: string;
  image: string;
  handle: string;
};

type ShopCategory = {
  id: string;
  label: string;
  image: string;
  bg: string;
  handle: string;
};

type ExploreStyle = {
  id: string;
  label: string;
  image: string | ImageSourcePropType;
  handle: string;
  accentColor: string;
};

type TinyEssential = {
  id: string;
  title: string;
  image: string;
  handle: string;
  accentColor: string;
};

type OurBrand = {
  id: string;
  label: string;
  logoText: string;
  tagline: string;
  handle: string;
  image: string;
  bg: string;
  color: string;
};

type Product = {
  id: string;
  title: string;
  price: string;
  oldPrice: string | null;
  image: string;
  wishlist: boolean;
  tag: "NEW" | "SALE" | null;
};

type TabId = "home" | "categories" | "shop" | "account";

type HeaderProps = {
  cartCount?: number;
  isScrolled: boolean;
  onSearch?: () => void;
  onCart?: () => void;
  onWishlist?: () => void;
};

const AnimatedFlatList = Animated.createAnimatedComponent(
  FlatList<HeroBannerItem>,
);

const HERO_BANNERS: HeroBannerItem[] = [
  {
    id: "1",
    title: "little looks\nthey'll\nlove",
    subtitle: "New Spring Arrivals",
    cta: "Shop Now →",
    bg: "#FFF8F1",
    softColor: "rgba(217, 231, 234, 0.78)",
    accentColor: COLORS.blue,
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/baby_g_1.jpg?v=1775640362&width=600",
  },
  {
    id: "2",
    title: "From little\nmoments to big milestones.",
    subtitle: "Baby Essentials",
    cta: "Shop Now →",
    bg: "#FFF3EF",
    softColor: "rgba(224, 147, 142, 0.18)",
    accentColor: COLORS.pinkAccent,
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/b_aby_b_1.jpg?v=1775640444&width=600",
  },
  {
    id: "3",
    title: "Made with love for every\nfamily",
    subtitle: "Toddler Collection",
    cta: "Shop Now →",
    bg: "#FFF1E8",
    softColor: "rgba(246, 185, 159, 0.26)",
    accentColor: COLORS.orange,
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/CAR_SPR26_RetroSport_Trend_04_03808_E_1.jpg?v=1775640699&width=600",
  },
];

const AGE_GROUPS: AgeCategory[] = [
  {
    id: "baby-girl",
    label: "Baby Girl",
    sub: "NB-24M",
    bg: "#FBE4E1",
    image: "https://via.placeholder.com/200x200?text=Baby+Girl",
    handle: "baby-girl",
  },
  {
    id: "baby-boy",
    label: "Baby Boy",
    sub: "NB-24M",
    bg: "#EAF3F4",
    image: "https://via.placeholder.com/200x200?text=Baby+Boy",
    handle: "baby-boy",
  },
  {
    id: "toddler-girl",
    label: "Toddler Girl",
    sub: "2T-4T",
    bg: "#FBE4E1",
    image: "https://via.placeholder.com/200x200?text=Toddler+Girl",
    handle: "toddler-girl",
  },
  {
    id: "toddler-boy",
    label: "Toddler Boy",
    sub: "2T-4T",
    bg: "#EAF3F4",
    image: "https://via.placeholder.com/200x200?text=Toddler+Boy",
    handle: "toddler-boy",
  },
  {
    id: "kid-girl",
    label: "Kid Girl",
    sub: "4-8",
    bg: "#FBE4E1",
    image: "https://via.placeholder.com/200x200?text=Kid+Girl",
    handle: "kid-girl",
  },
  {
    id: "kid-boy",
    label: "Kid Boy",
    sub: "4-8",
    bg: "#EAF3F4",
    image: "https://via.placeholder.com/200x200?text=Kid+Boy",
    handle: "kid-boy",
  },
];

const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: "sets",
    label: "Sets",
    image: "https://via.placeholder.com/200x200?text=Sets",
    bg: "#EAF3F4",
    handle: "sets",
  },
  {
    id: "pajamas",
    label: "Pajamas",
    image: "https://via.placeholder.com/200x200?text=Pajamas",
    bg: "#FBE4E1",
    handle: "pajamas",
  },
  {
    id: "bottoms",
    label: "Bottoms",
    image: "https://via.placeholder.com/200x200?text=Bottoms",
    bg: "#FCE9DD",
    handle: "bottoms",
  },
  {
    id: "sleep-play",
    label: "Sleep & Play",
    image: "https://via.placeholder.com/200x200?text=Sleep+Play",
    bg: "#D9E7EA",
    handle: "sleep-play",
  },
  {
    id: "jackets",
    label: "Jackets",
    image: "https://via.placeholder.com/200x200?text=Jackets",
    bg: "#FFF8F1",
    handle: "jackets",
  },
  {
    id: "tops",
    label: "Tops",
    image: "https://via.placeholder.com/200x200?text=Tops",
    bg: "#EAF3F4",
    handle: "tops",
  },
  {
    id: "underwear-socks",
    label: "Underwear & Socks",
    image: "https://via.placeholder.com/200x200?text=Underwear+Socks",
    bg: "#FBE4E1",
    handle: "underwear-socks",
  },
  {
    id: "bodysuits",
    label: "Bodysuits",
    image: "https://via.placeholder.com/200x200?text=Bodysuits",
    bg: "#FCE9DD",
    handle: "bodysuits",
  },
  {
    id: "dresses",
    label: "Dresses",
    image: "https://via.placeholder.com/200x200?text=Dresses",
    bg: "#FBE4E1",
    handle: "dresses",
  },
  {
    id: "swimwear",
    label: "Swimwear",
    image: "https://via.placeholder.com/200x200?text=Swimwear",
    bg: "#FFF8F1",
    handle: "swimwear",
  },
  {
    id: "sunglasses",
    label: "Sunglasses",
    image: "https://via.placeholder.com/200x200?text=Sunglasses",
    bg: "#EAF3F4",
    handle: "sunglasses",
  },
];

const EXPLORE_STYLES: ExploreStyle[] = [
  {
    id: "sleep-play",
    label: "Sleep & Play",
    handle: "sleep-play",
    accentColor: COLORS.blueMid,
    image: "https://via.placeholder.com/200x200?text=Sleep+Play",
  },
  {
    id: "bodysuits",
    label: "Bodysuits",
    handle: "bodysuits",
    accentColor: COLORS.pinkAccent,
    image: "https://via.placeholder.com/200x200?text=Bodysuits",
  },
  {
    id: "rompers-dresses",
    label: "Rompers & Dresses",
    handle: "rompers-dresses",
    accentColor: COLORS.orange,
    image: "https://via.placeholder.com/200x200?text=Rompers+Dresses",
  },
  {
    id: "jeans",
    label: "Jeans",
    handle: "jeans",
    accentColor: COLORS.blue,
    image: "https://via.placeholder.com/200x200?text=Jeans",
  },
  {
    id: "shorts",
    label: "Shorts",
    handle: "shorts",
    accentColor: COLORS.pinkAccent,
    image: "https://via.placeholder.com/200x200?text=Shorts",
  },
  {
    id: "swim",
    label: "Swim",
    handle: "swim",
    accentColor: COLORS.orange,
    image: "https://via.placeholder.com/200x200?text=Swim",
  },
  {
    id: "clearance",
    label: "Clearance",
    handle: "clearance",
    accentColor: COLORS.sale,
    image: "https://via.placeholder.com/200x200?text=Clearance",
  },
];

const TINY_ESSENTIALS: TinyEssential[] = [
  {
    id: "newborn-essentials-baby-girl",
    title: "NEWBORN ESSENTIALS BABY GIRL",
    handle: "newborn-essentials-baby-girl",
    accentColor: COLORS.pinkAccent,
    image: "https://via.placeholder.com/200x200?text=Newborn+Girl",
  },
  {
    id: "baby-neutrals",
    title: "BABY NEUTRALS",
    handle: "baby-neutrals",
    accentColor: COLORS.orange,
    image: "https://via.placeholder.com/200x200?text=Baby+Neutrals",
  },
  {
    id: "newborn-essentials-baby-boy",
    title: "NEWBORN ESSENTIALS BABY BOY",
    handle: "newborn-essentials-baby-boy",
    accentColor: COLORS.blueMid,
    image: "https://via.placeholder.com/200x200?text=Newborn+Boy",
  },
];

const OUR_BRANDS: OurBrand[] = [
  {
    id: "carters",
    label: "Carter's",
    logoText: "carter's",
    tagline: "Everyday baby & kid favorites for all their little moments.",
    handle: "carters",
    image: "https://via.placeholder.com/200x200?text=Carter%27s",
    bg: "#EAF3F4",
    color: COLORS.blue,
  },
  {
    id: "oshkosh",
    label: "OshKosh B'gosh",
    logoText: "oshkosh",
    tagline: "Iconic denim looks and playful outfits made for adventure.",
    handle: "oshkosh-1",
    image: "https://via.placeholder.com/200x200?text=OshKosh",
    bg: "#FCE9DD",
    color: COLORS.orange,
  },
  {
    id: "little-planet",
    label: "Little Planet",
    logoText: "little planet",
    tagline: "Organic cotton essentials with a calm, thoughtful feel.",
    handle: "little-planet",
    image: "https://via.placeholder.com/200x200?text=Little+Planet",
    bg: "#FFF8F1",
    color: COLORS.textDark,
  },
  {
    id: "purely-soft",
    label: "PurelySoft",
    logoText: "purely soft",
    tagline: "Ultra-soft comfort pieces designed for cozy everyday wear.",
    handle: "purely-soft",
    image: "https://via.placeholder.com/200x200?text=PurelySoft",
    bg: "#FBE4E1",
    color: COLORS.pinkAccent,
  },
];

const TOP_PICKS: Product[] = [
  {
    id: "p1",
    title: "2-Piece Dress Set",
    price: "$36.00",
    oldPrice: null,
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/baby_g_1.jpg?v=1775640362&width=600",
    wishlist: false,
    tag: null,
  },
  {
    id: "p2",
    title: "3-Piece Set",
    price: "$34.00",
    oldPrice: null,
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/b_aby_b_1.jpg?v=1775640444&width=600",
    wishlist: false,
    tag: "NEW",
  },
  {
    id: "p3",
    title: "Romper",
    price: "$44.00",
    oldPrice: "$55.00",
    image:
      "https://cdn.shopify.com/s/files/1/0112/1327/5202/files/CAR_SPR26_RetroSport_Trend_04_03808_E_1.jpg?v=1775640699&width=600",
    wishlist: true,
    tag: "SALE",
  },
];

const LATEST_COLLECTION: Product[] = [
  {
    id: "lc1",
    title: "Toddler Boy Graphic Tee with Shorts",
    price: "$50.00",
    oldPrice: null,
    image:
      "https://carters.com.lb/cdn/shop/files/2U651310-2U650710.jpg?v=1776847596&width=900",
    wishlist: false,
    tag: "NEW",
  },
  {
    id: "lc2",
    title: "Boys Active Graphic Tee with Mesh Shorts",
    price: "$58.00",
    oldPrice: null,
    image:
      "https://carters.com.lb/cdn/shop/files/3U621410-3U622110.jpg?v=1776847409&width=900",
    wishlist: false,
    tag: "NEW",
  },
  {
    id: "lc3",
    title: "Toddler Girl Top with Athletic Shorts",
    price: "$45.00",
    oldPrice: null,
    image:
      "https://carters.com.lb/cdn/shop/files/2U547210-2U547410.jpg?v=1776845682&width=900",
    wishlist: false,
    tag: "NEW",
  },
];

function Header({
  cartCount = 0,
  isScrolled,
  onSearch,
  onCart,
  onWishlist,
}: HeaderProps) {
  return (
    <View style={[styles.header, isScrolled && styles.headerScrolled]}>
      <View style={styles.headerLeft}>
        <TouchableOpacity
          style={[
            styles.headerCircleBtn,
            !isScrolled && styles.headerCircleTransparent,
          ]}
          activeOpacity={0.75}
        >
          <Ionicons name="menu-outline" size={24} color={COLORS.blue} />
        </TouchableOpacity>

        <View style={styles.logoWrap}>
          <Text style={styles.headerLogo}>carter&apos;s</Text>
          <Text style={styles.headerSubLogo}>Lebanon</Text>
        </View>
      </View>

      <View style={styles.headerRight}>
        <TouchableOpacity
          style={[
            styles.headerCircleBtn,
            !isScrolled && styles.headerCircleTransparent,
          ]}
          onPress={onSearch}
          activeOpacity={0.75}
        >
          <Ionicons name="search-outline" size={21} color={COLORS.blue} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.headerCircleBtn,
            !isScrolled && styles.headerCircleTransparent,
          ]}
          onPress={onWishlist}
          activeOpacity={0.75}
        >
          <Ionicons name="heart-outline" size={22} color={COLORS.blue} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.headerCircleBtn,
            !isScrolled && styles.headerCircleTransparent,
          ]}
          onPress={onCart}
          activeOpacity={0.75}
        >
          <View>
            <Ionicons name="bag-outline" size={22} color={COLORS.blue} />

            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function HeroWaterDropDots({
  scrollX,
  accentColor,
}: {
  scrollX: Animated.Value;
  accentColor: string;
}) {
  const inputRange = HERO_BANNERS.map((_, index) => index * SCREEN_W);
  const outputRange = HERO_BANNERS.map((_, index) => index * HERO_DOT_STEP);

  const translateX = scrollX.interpolate({
    inputRange,
    outputRange,
    extrapolate: "clamp",
  });

  const scaleX = scrollX.interpolate({
    inputRange: [0, SCREEN_W * 0.5, SCREEN_W, SCREEN_W * 1.5, SCREEN_W * 2],
    outputRange: [1, 1.8, 1, 1.8, 1],
    extrapolate: "clamp",
  });

  const scaleY = scrollX.interpolate({
    inputRange: [0, SCREEN_W * 0.5, SCREEN_W, SCREEN_W * 1.5, SCREEN_W * 2],
    outputRange: [1, 0.75, 1, 0.75, 1],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.heroDots}>
      <View style={styles.heroDotsTrack}>
        {HERO_BANNERS.map((banner) => (
          <View
            key={banner.id}
            style={[
              styles.heroDotIdle,
              { borderColor: `${banner.accentColor}55` },
            ]}
          />
        ))}

        <Animated.View
          style={[
            styles.heroDropDot,
            {
              backgroundColor: accentColor,
              shadowColor: accentColor,
              transform: [{ translateX }, { scaleX }, { scaleY }],
            },
          ]}
        />
      </View>
    </View>
  );
}

function HeroBanner({
  items = HERO_BANNERS,
  onShopNow,
}: {
  items?: HeroBannerItem[];
  onShopNow?: (banner: HeroBannerItem) => void;
}) {
  const banner = items.length > 0 ? items[0] : HERO_BANNERS[0];
  const activeBg = banner?.bg || COLORS.offWhite;

  return (
    <View style={[styles.heroContainer, { backgroundColor: activeBg }]}>
      <View style={[styles.heroSlide, { backgroundColor: banner.bg }]}>
        <View
          style={[
            styles.heroBlobPrimary,
            { backgroundColor: banner.softColor },
          ]}
        />

        <View style={styles.heroPatternWrap}>
          {Array.from({ length: 18 }).map((_, dotIndex) => (
            <View key={`hero-dot-${dotIndex}`} style={styles.heroDotBg} />
          ))}
        </View>

        <View style={styles.heroContent}>
          <View style={styles.heroTextCol}>
            <View style={styles.heroPill}>
              <View
                style={[
                  styles.heroPillDot,
                  { backgroundColor: banner.accentColor },
                ]}
              />
              <Text style={styles.heroPillText}>{banner.subtitle}</Text>
            </View>

            <Text style={[styles.heroTitle, { color: banner.accentColor }]}>
              {banner.title}
            </Text>

            <Text style={styles.heroDescription}>
              Premium everyday outfits for babies and kids.
            </Text>

            <TouchableOpacity
              style={[
                styles.heroCta,
                {
                  backgroundColor: banner.accentColor,
                  shadowColor: banner.accentColor,
                },
              ]}
              onPress={() => onShopNow?.(banner)}
              activeOpacity={0.84}
            >
              <Text style={styles.heroCtaText}>{banner.cta}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.heroImageCol}>
            <View
              style={[
                styles.heroImageBackCard,
                { backgroundColor: banner.softColor },
              ]}
            />

            <View style={styles.heroImageFrame}>
              <Image
                source={{ uri: banner.image }}
                style={styles.heroImage}
                resizeMode="cover"
              />

              <View style={styles.heroImageBadge}>
                <Ionicons
                  name="sparkles"
                  size={12}
                  color={banner.accentColor}
                />
                <Text
                  style={[
                    styles.heroImageBadgeText,
                    { color: banner.accentColor },
                  ]}
                >
                  New in
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function SectionHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: React.ReactNode;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      </View>

      {right}
    </View>
  );
}

function PromoStrip() {
  const items: { icon: IconName; text: string }[] = [
    { icon: "rocket-outline", text: "Fast Delivery" },
    { icon: "storefront-outline", text: "Pickup in Dora" },
    { icon: "card-outline", text: "All Visa Cards" },
  ];

  return (
    <View style={styles.promoStrip}>
      {items.map((item) => (
        <View key={item.text} style={styles.promoItem}>
          <View style={styles.promoIconCircle}>
            <Ionicons name={item.icon} size={14} color={COLORS.blue} />
          </View>
          <Text style={styles.promoText}>{item.text}</Text>
        </View>
      ))}
    </View>
  );
}

function AgeRow({
  categories = AGE_GROUPS,
  onPress,
}: {
  categories?: AgeCategory[];
  onPress?: (category: AgeCategory) => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SectionHeader
        title="Shop by Age"
        subtitle="Choose the right age range"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.ageRow}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.ageItem}
            onPress={() => onPress?.(category)}
            activeOpacity={0.78}
          >
            <View style={[styles.ageCircle, { backgroundColor: category.bg }]}>
              <Image
                source={{ uri: category.image }}
                style={styles.ageImage}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.ageLabel} numberOfLines={1}>
              {category.label}
            </Text>

            <Text style={styles.ageSub} numberOfLines={1}>
              {category.sub}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function ProductCard({
  item,
  onWishlistToggle,
  onPress,
}: {
  item: Product;
  onWishlistToggle?: (id: string, value: boolean) => void;
  onPress?: (product: Product) => void;
}) {
  const [wished, setWished] = useState(item.wishlist);

  const toggleWishlist = () => {
    const nextValue = !wished;
    setWished(nextValue);
    onWishlistToggle?.(item.id, nextValue);
  };

  return (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => onPress?.(item)}
      activeOpacity={0.88}
    >
      <View style={styles.productImageWrap}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        {item.tag && (
          <View
            style={[
              styles.productTag,
              item.tag === "SALE" ? styles.tagSale : styles.tagNew,
            ]}
          >
            <Text style={styles.productTagText}>{item.tag}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.wishBtn}
          onPress={toggleWishlist}
          activeOpacity={0.75}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={wished ? "heart" : "heart-outline"}
            size={18}
            color={wished ? COLORS.pinkAccent : COLORS.textLight}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={11} color={COLORS.orange} />
          <Text style={styles.ratingText}>4.8</Text>
          <Text style={styles.ratingMuted}>• Carter&apos;s pick</Text>
        </View>

        <View style={styles.priceRow}>
          <Text
            style={[
              styles.productPrice,
              item.oldPrice ? { color: COLORS.sale } : null,
            ]}
          >
            {item.price}
          </Text>

          {item.oldPrice && (
            <Text style={styles.productOldPrice}>{item.oldPrice}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

function TopPicksSection({
  products = TOP_PICKS,
  onSeeAll,
  onProductPress,
  onWishlist,
}: {
  products?: Product[];
  onSeeAll?: () => void;
  onProductPress?: (product: Product) => void;
  onWishlist?: (id: string, value: boolean) => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SectionHeader
        title="Top Picks For You"
        subtitle="Fresh styles parents love"
        right={
          <TouchableOpacity style={styles.seeAllBtn} onPress={onSeeAll}>
            <Text style={styles.seeAll}>See All</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.blue} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.topPicksRow}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onPress={onProductPress}
            onWishlistToggle={onWishlist}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function ShopCategorySection({
  categories = SHOP_CATEGORIES,
  onPress,
}: {
  categories?: ShopCategory[];
  onPress?: (category: ShopCategory) => void;
}) {
  const featuredCategory = categories[0];
  const gridCategories = categories.slice(1);

  return (
    <View style={styles.categorySectionBlock}>
      <SectionHeader
        title="Shop by Category"
        subtitle="Curated outfits, essentials & favorites"
        right={
          <View style={styles.categoryHeaderBadge}>
            <Ionicons name="sparkles-outline" size={13} color={COLORS.blue} />
            <Text style={styles.categoryHeaderBadgeText}>Shop all</Text>
          </View>
        }
      />

      {featuredCategory && (
        <TouchableOpacity
          style={styles.categoryFeatureCard}
          onPress={() => onPress?.(featuredCategory)}
          activeOpacity={0.88}
        >
          <View
            style={[
              styles.categoryFeatureArt,
              { backgroundColor: featuredCategory.bg },
            ]}
          >
            <View style={styles.categoryFeatureBlob} />

            <View style={styles.categoryFeatureDotPattern}>
              {Array.from({ length: 12 }).map((_, index) => (
                <View
                  key={`category-feature-dot-${index}`}
                  style={styles.categoryFeatureDot}
                />
              ))}
            </View>

            <Image
              source={{ uri: featuredCategory.image }}
              style={styles.categoryFeatureImage}
              resizeMode="cover"
            />

            <View style={styles.categoryFeatureImageFade} />
          </View>

          <View style={styles.categoryFeatureContent}>
            <View style={styles.categoryFeatureTextWrap}>
              <Text style={styles.categoryEyebrow}>Featured category</Text>

              <Text style={styles.categoryFeatureTitle} numberOfLines={1}>
                {featuredCategory.label}
              </Text>

              <Text style={styles.categoryFeatureSub} numberOfLines={2}>
                Easy matching looks made for everyday comfort.
              </Text>
            </View>

            <View style={styles.categoryFeatureAction}>
              <Text style={styles.categoryFeatureActionText}>Shop</Text>
              <Ionicons name="arrow-forward" size={13} color={COLORS.white} />
            </View>
          </View>
        </TouchableOpacity>
      )}

      <View style={styles.categoryGrid}>
        {gridCategories.map((category, index) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryCard}
            onPress={() => onPress?.(category)}
            activeOpacity={0.86}
          >
            <View
              style={[
                styles.categoryMiniImageWrap,
                { backgroundColor: category.bg },
              ]}
            >
              <Image
                source={{ uri: category.image }}
                style={styles.categoryMiniImage}
                resizeMode="cover"
              />

              <View style={styles.categoryMiniSoftOverlay} />

              <View style={styles.categoryNumberPill}>
                <Text style={styles.categoryNumberText}>
                  {String(index + 2).padStart(2, "0")}
                </Text>
              </View>
            </View>

            <View style={styles.categoryCardFooter}>
              <Text style={styles.categoryLabel} numberOfLines={2}>
                {category.label}
              </Text>

              <View style={styles.categoryShopRow}>
                <Text style={styles.categoryShopHint}>Explore</Text>
                <Ionicons
                  name="chevron-forward"
                  size={12}
                  color={COLORS.blue}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function ExploreStylesSection({
  items = EXPLORE_STYLES,
  onPress,
}: {
  items?: ExploreStyle[];
  onPress?: (style: ExploreStyle) => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SectionHeader
        title="Explore Styles"
        subtitle="Shop the looks kids love"
        right={
          <TouchableOpacity style={styles.seeAllBtn}>
            <Text style={styles.seeAll}>Explore</Text>
            <Ionicons name="sparkles-outline" size={14} color={COLORS.blue} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.exploreRow}
      >
        {items.map((style) => (
          <TouchableOpacity
            key={style.id}
            style={styles.exploreCard}
            onPress={() => onPress?.(style)}
            activeOpacity={0.86}
          >
            <Image
              source={
                typeof style.image === "string"
                  ? { uri: style.image }
                  : style.image
              }
              style={styles.exploreImage}
              resizeMode="cover"
            />

            <View style={styles.exploreOverlay} />
            <View
              style={[
                styles.exploreAccent,
                { backgroundColor: style.accentColor },
              ]}
            />

            <View style={styles.exploreTextWrap}>
              <Text style={styles.exploreLabel} numberOfLines={2}>
                {style.label}
              </Text>

              <View style={styles.exploreCta}>
                <Text style={styles.exploreCtaText}>Shop now</Text>
                <Ionicons name="arrow-forward" size={12} color={COLORS.white} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function TinyEssentialsSection({
  items = TINY_ESSENTIALS,
  onPress,
}: {
  items?: TinyEssential[];
  onPress?: (item: TinyEssential) => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SectionHeader
        title="Tiny Essentials"
        subtitle="Soft newborn must-haves"
        right={
          <View style={styles.tinyHeaderBadge}>
            <Ionicons name="heart" size={13} color={COLORS.pinkAccent} />
            <Text style={styles.tinyHeaderBadgeText}>Newborn</Text>
          </View>
        }
      />

      <View style={styles.tinyGrid}>
        {items.map((item, index) => {
          const isLarge = index === 0;

          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.tinyCard, isLarge && styles.tinyCardLarge]}
              onPress={() => onPress?.(item)}
              activeOpacity={0.86}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.tinyImage}
                resizeMode="cover"
              />

              <View style={styles.tinyOverlay} />

              <View
                style={[
                  styles.tinyAccentLine,
                  { backgroundColor: item.accentColor },
                ]}
              />

              <View style={styles.tinyContent}>
                <Text
                  style={[styles.tinyTitle, !isLarge && styles.tinyTitleSmall]}
                  numberOfLines={2}
                >
                  {item.title}
                </Text>

                <View
                  style={[
                    styles.tinyShopBtn,
                    { backgroundColor: item.accentColor },
                    isLarge && styles.tinyShopBtnLarge,
                  ]}
                >
                  <Text style={styles.tinyShopText}>Shop now</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={12}
                    color={COLORS.white}
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function OurBrandsSection({
  brands = OUR_BRANDS,
  onPress,
}: {
  brands?: OurBrand[];
  onPress?: (brand: OurBrand) => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SectionHeader
        title="Our Brands"
        subtitle="Discover the Carter's family of brands"
        right={
          <View style={styles.brandsHeaderBadge}>
            <Ionicons name="sparkles" size={13} color={COLORS.blue} />
            <Text style={styles.brandsHeaderBadgeText}>Featured brands</Text>
          </View>
        }
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.brandsRow}
      >
        {brands.map((brand) => (
          <TouchableOpacity
            key={brand.id}
            style={[styles.brandShowcaseCard, { backgroundColor: brand.bg }]}
            onPress={() => onPress?.(brand)}
            activeOpacity={0.88}
          >
            <View style={styles.brandImageWrap}>
              <Image
                source={{ uri: brand.image }}
                style={styles.brandImage}
                resizeMode="cover"
              />

              <View style={styles.brandImageOverlay} />
              <View
                style={[
                  styles.brandAccentBar,
                  { backgroundColor: brand.color },
                ]}
              />

              <View style={styles.brandTopMeta}>
                <View style={styles.brandWordmarkPill}>
                  <Text style={styles.brandWordmarkText} numberOfLines={1}>
                    {brand.logoText}
                  </Text>
                </View>

                <View
                  style={[
                    styles.brandArrowCircle,
                    { backgroundColor: brand.color },
                  ]}
                >
                  <Ionicons
                    name="arrow-forward"
                    size={14}
                    color={COLORS.white}
                  />
                </View>
              </View>
            </View>

            <View style={styles.brandContentCard}>
              <Text style={styles.brandLabel} numberOfLines={1}>
                {brand.label}
              </Text>

              <Text style={styles.brandTagline} numberOfLines={2}>
                {brand.tagline}
              </Text>

              <View style={styles.brandFooterRow}>
                <View
                  style={[
                    styles.brandShopPill,
                    { borderColor: `${brand.color}33` },
                  ]}
                >
                  <Text
                    style={[styles.brandShopPillText, { color: brand.color }]}
                  >
                    Shop brand
                  </Text>
                </View>

                <Text style={styles.brandCollectionHint}>Baby & kids</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function LatestCollectionSection({
  products = LATEST_COLLECTION,
  onSeeAll,
  onProductPress,
  onWishlist,
}: {
  products?: Product[];
  onSeeAll?: () => void;
  onProductPress?: (product: Product) => void;
  onWishlist?: (id: string, value: boolean) => void;
}) {
  return (
    <View style={styles.latestSection}>
      <SectionHeader
        title="Latest Collection"
        subtitle="New arrivals just landed"
        right={
          <TouchableOpacity style={styles.latestSeeAllBtn} onPress={onSeeAll}>
            <Text style={styles.latestSeeAllText}>View all</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <View style={styles.latestHeroStrip}>
        <View>
          <Text style={styles.latestEyebrow}>Spring summer season</Text>
          <Text style={styles.latestHeroTitle}>
            Fresh outfits for every day
          </Text>
        </View>

        <View style={styles.latestHeroIcon}>
          <Ionicons name="sparkles" size={20} color={COLORS.blue} />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.latestRow}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onPress={onProductPress}
            onWishlistToggle={onWishlist}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function BottomTabs({
  active = "home",
  onTab,
}: {
  active?: TabId;
  onTab?: (tabId: TabId) => void;
}) {
  const tabs: {
    id: TabId;
    label: string;
    icon: IconName;
    iconOutline: IconName;
  }[] = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      iconOutline: "home-outline",
    },
    {
      id: "categories",
      label: "Categories",
      icon: "grid",
      iconOutline: "grid-outline",
    },
    {
      id: "shop",
      label: "Shop",
      icon: "bag",
      iconOutline: "bag-outline",
    },
    {
      id: "account",
      label: "Account",
      icon: "person",
      iconOutline: "person-outline",
    },
  ];

  return (
    <View style={styles.bottomTabs}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;

        return (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tabItem, isActive && styles.tabItemActive]}
            onPress={() => onTab?.(tab.id)}
            activeOpacity={0.78}
          >
            <View style={[styles.tabIconBox, isActive && styles.tabIconActive]}>
              <Ionicons
                name={isActive ? tab.icon : tab.iconOutline}
                size={21}
                color={isActive ? COLORS.white : COLORS.textLight}
              />
            </View>

            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [cartCount] = useState(3);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [shopifyProducts, setShopifyProducts] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [rawResponse, setRawResponse] = useState<string | null>(null);
  const [heroBanners, setHeroBanners] =
    useState<HeroBannerItem[]>(HERO_BANNERS);
  const [shopCategories, setShopCategories] =
    useState<ShopCategory[]>(SHOP_CATEGORIES);
  const [topPicksProducts, setTopPicksProducts] =
    useState<Product[]>(TOP_PICKS);
  const [latestCollectionProducts, setLatestCollectionProducts] =
    useState<Product[]>(LATEST_COLLECTION);
  const [ageGroups, setAgeGroups] = useState<AgeCategory[]>(AGE_GROUPS);
  const [exploreStylesState, setExploreStylesState] =
    useState<ExploreStyle[]>(EXPLORE_STYLES);
  const [tinyEssentialsState, setTinyEssentialsState] =
    useState<TinyEssential[]>(TINY_ESSENTIALS);
  const [ourBrandsState, setOurBrandsState] = useState<OurBrand[]>(OUR_BRANDS);

  useEffect(() => {
    const fetchShopifyProducts = async () => {
      try {
        setLoading(true);

        const query = `
          query {
            products(first: 5) {
              edges {
                node {
                  id
                  title
                  handle
                  priceRange {
                    minVariantPrice {
                      amount
                      currencyCode
                    }
                  }
                  featuredImage {
                    url
                  }
                }
              }
            }
          }
        `;

        console.log("Fetching Shopify products...");

        const response = await shopifyClient.request(query);

        const debugResponse = {
          data: response.data ?? null,
          errors: response.errors ?? null,
        };
        const raw = JSON.stringify(debugResponse, null, 2);
        console.log("Shopify response:", raw);
        setRawResponse(raw);

        const products = (response?.data?.products?.edges as any[]) || [];

        setShopifyProducts(products);
        if (response.errors) {
          const rawErrors = JSON.stringify(response.errors, null, 2);
          setError(rawErrors);
          setRawResponse(rawErrors);
        } else {
          setError(null);
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        console.error("Shopify error:", errorMessage);
        setError(errorMessage);
        setRawResponse(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchShopifyProducts();
  }, []);

  useEffect(() => {
    const loadShopifyHome = async () => {
      try {
        const collections = await getCollections();

        const banners = collections
          .slice(0, 3)
          .map((category: any, index: number) => ({
            id: category.id,
            title: category.title,
            subtitle: category.description ?? category.title,
            cta: "Shop Now →",
            bg: HERO_BANNERS[index]?.bg ?? COLORS.offWhite,
            softColor: HERO_BANNERS[index]?.softColor ?? COLORS.blueLight,
            accentColor: HERO_BANNERS[index]?.accentColor ?? COLORS.blue,
            image: category.image?.url ?? HERO_BANNERS[index]?.image,
          }));

        if (banners.length > 0) setHeroBanners(banners);

        const mappedCats = collections.slice(0, 6).map(
          (col: any, idx: number) =>
            ({
              id: col.id,
              label: col.title,
              image: col.image?.url ?? PLACEHOLDER_IMAGE,
              bg: CATEGORY_BG_COLORS[idx % CATEGORY_BG_COLORS.length],
              handle: col.handle,
            }) as ShopCategory,
        );

        if (mappedCats.length > 0) setShopCategories(mappedCats);

        // map age groups
        try {
          const ageHandles = AGE_GROUPS.map((g) => g.handle);
          const foundAgeGroups = ageHandles.map(
            (handle: string, idx: number) => {
              const col = collections.find((c: any) => c.handle === handle);
              if (col) {
                return {
                  id: col.id,
                  label: col.title,
                  sub: col.description ?? AGE_GROUPS[idx]?.sub ?? "",
                  bg:
                    AGE_GROUPS[idx]?.bg ??
                    CATEGORY_BG_COLORS[idx % CATEGORY_BG_COLORS.length],
                  image: col.image?.url ?? AGE_GROUPS[idx]?.image,
                  handle: col.handle,
                } as AgeCategory;
              }

              return AGE_GROUPS[idx];
            },
          );

          setAgeGroups(foundAgeGroups);
        } catch (err) {
          console.warn("Unable to build age groups from collections:", err);
        }

        // Explore styles
        try {
          const styleHandles = EXPLORE_STYLES.map((s) => s.handle);
          const foundStyles = styleHandles.map(
            (handle: string, idx: number) => {
              const col = collections.find((c: any) => c.handle === handle);
              if (col) {
                return {
                  id: col.id,
                  label: col.title,
                  handle: col.handle,
                  accentColor:
                    EXPLORE_STYLES[idx]?.accentColor ?? COLORS.blueMid,
                  image: col.image?.url ?? EXPLORE_STYLES[idx]?.image,
                } as ExploreStyle;
              }

              return EXPLORE_STYLES[idx];
            },
          );

          setExploreStylesState(foundStyles);
        } catch (err) {
          console.warn("Unable to build explore styles from collections:", err);
        }

        // Tiny essentials
        try {
          const tinyHandles = TINY_ESSENTIALS.map((t) => t.handle);
          const foundTiny = tinyHandles.map((handle: string, idx: number) => {
            const col = collections.find((c: any) => c.handle === handle);
            if (col) {
              return {
                id: col.id,
                title: col.title,
                handle: col.handle,
                accentColor: TINY_ESSENTIALS[idx]?.accentColor ?? COLORS.orange,
                image: col.image?.url ?? TINY_ESSENTIALS[idx]?.image,
              } as TinyEssential;
            }

            return TINY_ESSENTIALS[idx];
          });

          setTinyEssentialsState(foundTiny);
        } catch (err) {
          console.warn(
            "Unable to build tiny essentials from collections:",
            err,
          );
        }

        // Our brands
        try {
          const brandHandles = OUR_BRANDS.map((b) => b.handle);
          const foundBrands = brandHandles.map(
            (handle: string, idx: number) => {
              const col = collections.find((c: any) => c.handle === handle);
              if (col) {
                return {
                  id: col.id,
                  label: col.title,
                  logoText: OUR_BRANDS[idx]?.logoText ?? col.title,
                  tagline: OUR_BRANDS[idx]?.tagline ?? col.description ?? "",
                  handle: col.handle,
                  image: col.image?.url ?? OUR_BRANDS[idx]?.image,
                  bg:
                    OUR_BRANDS[idx]?.bg ??
                    CATEGORY_BG_COLORS[idx % CATEGORY_BG_COLORS.length],
                  color: OUR_BRANDS[idx]?.color ?? COLORS.textDark,
                } as OurBrand;
              }

              return OUR_BRANDS[idx];
            },
          );

          setOurBrandsState(foundBrands);
        } catch (err) {
          console.warn("Unable to build brands from collections:", err);
        }
      } catch (error) {
        console.error("Unable to fetch collections:", error);
      }
    };

    loadShopifyHome();
  }, []);

  const handleMainScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = e.nativeEvent.contentOffset.y;
    setIsHeaderScrolled(offsetY > 55);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <Header
        cartCount={cartCount}
        isScrolled={isHeaderScrolled}
        onSearch={() => console.log("Open search")}
        onCart={() => console.log("Open cart")}
        onWishlist={() => console.log("Open wishlist")}
      />

      <ScrollView
        style={styles.scrollBody}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleMainScroll}
        scrollEventThrottle={16}
      >
        <HeroBanner
          items={heroBanners}
          onShopNow={(banner) => console.log("Shop now:", banner.subtitle)}
        />

        <PromoStrip />

        <AgeRow
          categories={ageGroups}
          onPress={(category) =>
            console.log("Navigate to age group:", category.handle)
          }
        />

        <TopPicksSection
          products={topPicksProducts}
          onSeeAll={() => console.log("See all top picks")}
          onProductPress={(product) =>
            console.log("Navigate to product:", product.id)
          }
          onWishlist={(id, value) => console.log("Wishlist", id, value)}
        />

        <ShopCategorySection
          categories={shopCategories}
          onPress={(category) =>
            console.log("Navigate to shop category:", category.handle)
          }
        />

        <ExploreStylesSection
          items={exploreStylesState}
          onPress={(style) =>
            console.log("Navigate to explore style:", style.handle)
          }
        />

        <TinyEssentialsSection
          items={tinyEssentialsState}
          onPress={(item) =>
            console.log("Navigate to tiny essential:", item.handle)
          }
        />

        <OurBrandsSection
          brands={ourBrandsState}
          onPress={(brand) => console.log("Navigate to brand:", brand.handle)}
        />

        <LatestCollectionSection
          products={latestCollectionProducts}
          onSeeAll={() => console.log("See all latest collection")}
          onProductPress={(product) =>
            console.log("Navigate to product:", product.id)
          }
          onWishlist={(id, value) =>
            console.log("Latest collection wishlist", id, value)
          }
        />

        <View style={{ padding: 16 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 12,
              color: COLORS.textDark,
            }}
          >
            Shopify Products
          </Text>

          {error ? (
            <View
              style={{
                backgroundColor: "#ffebee",
                padding: 12,
                borderRadius: 6,
              }}
            >
              <Text style={{ color: "#c62828", fontWeight: "600" }}>
                Error:
              </Text>
              <Text style={{ color: "#c62828", fontSize: 12, marginTop: 4 }}>
                {error}
              </Text>
            </View>
          ) : loading ? (
            <Text style={{ color: COLORS.textLight }}>Loading products...</Text>
          ) : shopifyProducts.length > 0 ? (
            shopifyProducts.map((product) => (
              <View
                key={product.node.id}
                style={{
                  marginBottom: 12,
                  padding: 12,
                  backgroundColor: COLORS.white,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: COLORS.border,
                }}
              >
                {product.node.featuredImage?.url && (
                  <Image
                    source={{ uri: product.node.featuredImage.url }}
                    style={{
                      width: "100%",
                      height: 200,
                      borderRadius: 6,
                      marginBottom: 8,
                    }}
                    resizeMode="cover"
                  />
                )}

                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: COLORS.textDark,
                  }}
                >
                  {product.node.title}
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    color: COLORS.textLight,
                    marginTop: 4,
                  }}
                >
                  {product.node.handle}
                </Text>

                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "bold",
                    color: COLORS.blue,
                    marginTop: 8,
                  }}
                >
                  {product.node.priceRange.minVariantPrice.amount}{" "}
                  {product.node.priceRange.minVariantPrice.currencyCode}
                </Text>
              </View>
            ))
          ) : (
            <View style={{ gap: 8 }}>
              <Text style={{ color: COLORS.textLight }}>No products found</Text>
              {rawResponse ? (
                <View
                  style={{
                    backgroundColor: "#f4f4f4",
                    padding: 12,
                    borderRadius: 8,
                    marginTop: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      color: COLORS.textMid,
                      marginBottom: 6,
                    }}
                  >
                    Raw Shopify response:
                  </Text>
                  <Text
                    style={{
                      fontSize: 11,
                      color: COLORS.textLight,
                      lineHeight: 16,
                    }}
                  >
                    {rawResponse}
                  </Text>
                </View>
              ) : null}
            </View>
          )}
        </View>
      </ScrollView>

      <BottomTabs active={activeTab} onTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.offWhite,
  },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    paddingTop: Platform.OS === "ios" ? 52 : 36,
    paddingBottom: 13,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
  },
  headerScrolled: {
    backgroundColor: COLORS.card,
    borderBottomColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerRight: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 7,
  },
  headerCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCircleTransparent: {
    backgroundColor: "rgba(255,255,255,0.72)",
  },
  logoWrap: {
    alignItems: "flex-start",
  },
  headerLogo: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.blue,
    letterSpacing: -0.7,
    fontFamily: FONT,
    lineHeight: 24,
  },
  headerSubLogo: {
    fontSize: 9,
    color: COLORS.textMid,
    fontWeight: "700",
    letterSpacing: 1.3,
    textTransform: "uppercase",
    marginTop: -1,
    fontFamily: FONT,
  },
  cartBadge: {
    position: "absolute",
    top: -7,
    right: -9,
    backgroundColor: COLORS.pinkAccent,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: "800",
  },

  scrollBody: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Platform.OS === "ios" ? 142 : 128,
  },

  heroContainer: {
    width: SCREEN_W,
    height: 458,
    overflow: "hidden",
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  heroSlide: {
    width: SCREEN_W,
    height: 458,
    position: "relative",
    overflow: "hidden",
    paddingTop: Platform.OS === "ios" ? 112 : 102,
  },
  heroBlobPrimary: {
    position: "absolute",
    width: 285,
    height: 285,
    borderRadius: 143,
    top: -94,
    right: -78,
  },
  heroPatternWrap: {
    position: "absolute",
    top: 112,
    left: 18,
    width: 92,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    opacity: 0.42,
  },
  heroDotBg: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(11,30,66,0.24)",
  },
  heroContent: {
    flex: 1,
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 46,
  },
  heroTextCol: {
    flex: 1,
    justifyContent: "center",
    zIndex: 2,
    paddingRight: 8,
  },
  heroPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.84)",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
  },
  heroPillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  heroPillText: {
    fontSize: 10,
    color: COLORS.textMid,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "900",
    fontFamily: FONT,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 35,
    marginBottom: 10,
    letterSpacing: -1,
    fontFamily: FONT,
  },
  heroDescription: {
    maxWidth: 160,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textMid,
    fontWeight: "700",
    fontFamily: FONT,
    marginBottom: 18,
  },
  heroCta: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 17,
    paddingVertical: 10,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 5,
  },
  heroCtaText: {
    fontSize: 12,
    fontWeight: "900",
    color: COLORS.white,
    fontFamily: FONT,
  },
  heroImageCol: {
    width: 182,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 3,
  },
  heroImageBackCard: {
    position: "absolute",
    bottom: 18,
    width: 146,
    height: 216,
    borderRadius: 30,
    transform: [{ rotate: "8deg" }],
  },
  heroImageFrame: {
    width: 164,
    height: 254,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: COLORS.white,
    borderWidth: 5,
    borderColor: "rgba(255,255,255,0.86)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.13,
    shadowRadius: 22,
    elevation: 8,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroImageBadge: {
    position: "absolute",
    left: 10,
    bottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  heroImageBadgeText: {
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    fontFamily: FONT,
  },
  heroDots: {
    position: "absolute",
    bottom: 18,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  heroDotsTrack: {
    width: HERO_DOT_SIZE * HERO_BANNERS.length + HERO_DOT_GAP * 2,
    height: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
  },
  heroDotIdle: {
    width: HERO_DOT_SIZE,
    height: HERO_DOT_SIZE,
    borderRadius: HERO_DOT_SIZE / 2,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
  },
  heroDropDot: {
    position: "absolute",
    left: 0,
    top: 6,
    width: HERO_DOT_SIZE,
    height: HERO_DOT_SIZE,
    borderRadius: HERO_DOT_SIZE / 2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 7,
    elevation: 4,
  },

  promoStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  promoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
    justifyContent: "center",
  },
  promoIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.blueLight,
  },
  promoText: {
    fontSize: 10.5,
    color: COLORS.blue,
    fontWeight: "800",
    fontFamily: FONT,
  },

  sectionBlock: {
    marginTop: 14,
    backgroundColor: COLORS.card,
    paddingVertical: 17,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.textDark,
    fontFamily: FONT,
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 3,
    fontWeight: "600",
    fontFamily: FONT,
  },

  ageRow: {
    paddingHorizontal: 12,
    gap: 12,
  },
  ageItem: {
    alignItems: "center",
    width: 86,
  },
  ageCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    borderWidth: 2,
    borderColor: COLORS.white,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  ageImage: {
    width: "100%",
    height: "100%",
  },
  ageLabel: {
    fontSize: 11.5,
    fontWeight: "900",
    color: COLORS.textDark,
    textAlign: "center",
    fontFamily: FONT,
  },
  ageSub: {
    fontSize: 10.5,
    color: COLORS.blue,
    textAlign: "center",
    marginTop: 2,
    fontWeight: "900",
    fontFamily: FONT,
  },

  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.blueLight,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 2,
  },
  seeAll: {
    fontSize: 12,
    color: COLORS.blue,
    fontWeight: "800",
    fontFamily: FONT,
  },

  topPicksRow: {
    paddingHorizontal: 12,
    gap: 13,
  },
  productCard: {
    width: 152,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  productImageWrap: {
    width: "100%",
    height: 166,
    position: "relative",
    backgroundColor: COLORS.blueLight,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  productTag: {
    position: "absolute",
    top: 9,
    left: 9,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagNew: {
    backgroundColor: COLORS.blue,
  },
  tagSale: {
    backgroundColor: COLORS.sale,
  },
  productTagText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
    fontFamily: FONT,
  },
  wishBtn: {
    position: "absolute",
    top: 9,
    right: 9,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  productInfo: {
    padding: 11,
  },
  productTitle: {
    fontSize: 12.5,
    fontWeight: "800",
    color: COLORS.textDark,
    marginBottom: 6,
    lineHeight: 16.5,
    fontFamily: FONT,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginBottom: 7,
  },
  ratingText: {
    fontSize: 10,
    color: COLORS.textMid,
    fontWeight: "800",
    fontFamily: FONT,
  },
  ratingMuted: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: "600",
    fontFamily: FONT,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.textDark,
    fontFamily: FONT,
  },
  productOldPrice: {
    fontSize: 11,
    color: COLORS.textLight,
    textDecorationLine: "line-through",
    fontFamily: FONT,
  },

  categorySectionBlock: {
    marginTop: 14,
    backgroundColor: "#FFF8F1",
    paddingVertical: 17,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  categoryHeaderBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.blueLight,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
  },
  categoryHeaderBadgeText: {
    fontSize: 11.5,
    color: COLORS.blue,
    fontWeight: "900",
    fontFamily: FONT,
  },
  categoryFeatureCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "rgba(241, 222, 214, 0.95)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5,
  },
  categoryFeatureArt: {
    height: 176,
    position: "relative",
    overflow: "hidden",
  },
  categoryFeatureBlob: {
    position: "absolute",
    width: 178,
    height: 178,
    borderRadius: 89,
    right: -42,
    top: -62,
    backgroundColor: "rgba(255,255,255,0.48)",
  },
  categoryFeatureDotPattern: {
    position: "absolute",
    top: 18,
    left: 18,
    width: 70,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    opacity: 0.45,
    zIndex: 2,
  },
  categoryFeatureDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(11,30,66,0.26)",
  },
  categoryFeatureImage: {
    width: "100%",
    height: "100%",
  },
  categoryFeatureImageFade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11,30,66,0.04)",
  },
  categoryFeatureContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
  },
  categoryFeatureTextWrap: {
    flex: 1,
  },
  categoryEyebrow: {
    fontSize: 9.5,
    color: COLORS.pinkAccent,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.9,
    fontFamily: FONT,
    marginBottom: 4,
  },
  categoryFeatureTitle: {
    fontSize: 18,
    color: COLORS.textDark,
    fontWeight: "900",
    letterSpacing: -0.35,
    fontFamily: FONT,
    marginBottom: 4,
  },
  categoryFeatureSub: {
    fontSize: 11.5,
    color: COLORS.textMid,
    fontWeight: "600",
    lineHeight: 16,
    fontFamily: FONT,
  },
  categoryFeatureAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.blue,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 9,
    shadowColor: COLORS.blue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  categoryFeatureActionText: {
    color: COLORS.white,
    fontSize: 11.5,
    fontWeight: "900",
    fontFamily: FONT,
  },
  categoryGrid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  categoryCard: {
    width: (SCREEN_W - 44) / 2,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "rgba(241, 222, 214, 0.95)",
    padding: 9,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },
  categoryMiniImageWrap: {
    height: 112,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  categoryMiniImage: {
    width: "100%",
    height: "100%",
  },
  categoryMiniSoftOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  categoryNumberPill: {
    position: "absolute",
    top: 9,
    left: 9,
    minWidth: 29,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.96)",
  },
  categoryNumberText: {
    fontSize: 9.5,
    color: COLORS.blue,
    fontWeight: "900",
    fontFamily: FONT,
  },
  categoryCardFooter: {
    paddingTop: 10,
    paddingHorizontal: 2,
  },
  categoryLabel: {
    fontSize: 12.8,
    fontWeight: "900",
    color: COLORS.textDark,
    fontFamily: FONT,
    lineHeight: 16.5,
    minHeight: 34,
    marginBottom: 7,
  },
  categoryShopRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 2,
    backgroundColor: COLORS.blueLight,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  categoryShopHint: {
    fontSize: 10.5,
    color: COLORS.blue,
    fontWeight: "900",
    fontFamily: FONT,
  },

  exploreRow: {
    paddingHorizontal: 16,
    gap: 13,
  },
  exploreCard: {
    width: 176,
    height: 220,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: COLORS.blueLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.08,
    shadowRadius: 13,
    elevation: 4,
  },
  exploreImage: {
    width: "100%",
    height: "100%",
  },
  exploreOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11,30,66,0.26)",
  },
  exploreAccent: {
    position: "absolute",
    top: 14,
    left: 14,
    width: 36,
    height: 5,
    borderRadius: 999,
  },
  exploreTextWrap: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 14,
  },
  exploreLabel: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "900",
    lineHeight: 23,
    letterSpacing: -0.4,
    fontFamily: FONT,
    marginBottom: 10,
  },
  exploreCta: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  exploreCtaText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "900",
    fontFamily: FONT,
  },

  tinyHeaderBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBE4E1",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
  },
  tinyHeaderBadgeText: {
    fontSize: 11.5,
    color: COLORS.pinkAccent,
    fontWeight: "900",
    fontFamily: FONT,
  },
  tinyGrid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tinyCard: {
    width: "48%",
    height: 184,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: COLORS.blueLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.08,
    shadowRadius: 13,
    elevation: 4,
  },
  tinyCardLarge: {
    width: "100%",
    height: 224,
  },
  tinyImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  tinyOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11,30,66,0.28)",
  },
  tinyAccentLine: {
    position: "absolute",
    top: 14,
    left: 14,
    width: 38,
    height: 5,
    borderRadius: 999,
  },
  tinyContent: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 14,
  },
  tinyTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 22,
    letterSpacing: -0.3,
    fontFamily: FONT,
    marginBottom: 10,
  },
  tinyTitleSmall: {
    fontSize: 14.5,
    lineHeight: 18,
  },
  tinyShopBtn: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tinyShopBtnLarge: {
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  tinyShopText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "900",
    fontFamily: FONT,
  },

  brandsHeaderBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.blueLight,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
  },
  brandsHeaderBadgeText: {
    fontSize: 11.5,
    color: COLORS.blue,
    fontWeight: "900",
    fontFamily: FONT,
  },
  brandsRow: {
    paddingHorizontal: 16,
    gap: 14,
  },
  brandShowcaseCard: {
    width: 226,
    borderRadius: 26,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  brandImageWrap: {
    height: 188,
    position: "relative",
    backgroundColor: COLORS.blueLight,
  },
  brandImage: {
    width: "100%",
    height: "100%",
  },
  brandImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11,30,66,0.08)",
  },
  brandAccentBar: {
    position: "absolute",
    top: 14,
    left: 14,
    width: 40,
    height: 5,
    borderRadius: 999,
  },
  brandTopMeta: {
    position: "absolute",
    top: 26,
    left: 14,
    right: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandWordmarkPill: {
    maxWidth: "78%",
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  brandWordmarkText: {
    fontSize: 11,
    color: COLORS.textDark,
    fontWeight: "900",
    fontFamily: FONT,
    textTransform: "lowercase",
  },
  brandArrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  brandContentCard: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 14,
    minHeight: 112,
  },
  brandLabel: {
    fontSize: 15,
    color: COLORS.textDark,
    fontWeight: "900",
    fontFamily: FONT,
    marginBottom: 5,
    letterSpacing: -0.2,
  },
  brandTagline: {
    fontSize: 11.5,
    color: COLORS.textMid,
    fontWeight: "600",
    fontFamily: FONT,
    lineHeight: 16,
  },
  brandFooterRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  brandShopPill: {
    backgroundColor: COLORS.offWhite,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  brandShopPillText: {
    fontSize: 11,
    fontWeight: "900",
    fontFamily: FONT,
  },
  brandCollectionHint: {
    fontSize: 10.5,
    color: COLORS.textLight,
    fontWeight: "800",
    fontFamily: FONT,
  },

  latestSection: {
    marginTop: 14,
    backgroundColor: "#FFF8F1",
    paddingVertical: 17,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  latestSeeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.pinkAccent,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 2,
  },
  latestSeeAllText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: "900",
    fontFamily: FONT,
  },
  latestHeroStrip: {
    marginHorizontal: 16,
    marginBottom: 15,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  latestEyebrow: {
    fontSize: 10,
    color: COLORS.pinkAccent,
    textTransform: "uppercase",
    letterSpacing: 0.9,
    fontWeight: "900",
    fontFamily: FONT,
    marginBottom: 4,
  },
  latestHeroTitle: {
    fontSize: 15,
    color: COLORS.textDark,
    fontWeight: "900",
    fontFamily: FONT,
    letterSpacing: -0.2,
  },
  latestHeroIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },
  latestRow: {
    paddingHorizontal: 12,
    gap: 13,
  },

  bottomTabs: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: Platform.OS === "ios" ? 24 : 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    borderRadius: 30,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(241, 222, 214, 0.95)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 22,
    elevation: 18,
  },
  tabItem: {
    flex: 1,
    minHeight: 58,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  tabItemActive: {
    backgroundColor: COLORS.orangeSoft,
  },
  tabIconBox: {
    width: 36,
    height: 30,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  tabIconActive: {
    backgroundColor: COLORS.blue,
    shadowColor: COLORS.blue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 5,
  },
  tabLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    fontFamily: FONT,
    fontWeight: "700",
  },
  tabLabelActive: {
    color: COLORS.blue,
    fontWeight: "900",
  },
});
