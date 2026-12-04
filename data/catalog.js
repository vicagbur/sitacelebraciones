// Base de datos pública de Sita Celebraciones (generada desde el tarifario oficial)
// Sin costes internos ni datos privados: solo PVP, packs oficiales y reglas de pedido.
window.SITA_DATA = {
  brand: {
    name: "Sita Celebraciones",
    tagline: "Detalles personalizados hechos a mano para celebraciones con alma.",
    email: "sitacelebraciones@gmail.com",
    instagram: "https://www.instagram.com/sita.celebraciones/",
    instagramHandle: "@sita.celebraciones",
    whatsappNumber: "34681015983",
    whatsappDisplay: "681 015 983",
    espacioSintraUrl: "https://www.espaciosintra.es/",
    logo: "assets/img/logo-sita.png",
    espacioSintraLogo: "assets/img/logo-espacio-sintra-dark.svg"
  },

  rules: {
    minOrderEur: 25,
    volumeDiscountMinQty: 21, // "más de 20" => -10%
    volumeDiscountRate: 0.10,
    packBagPrice: 0.10
  },

  events: [
    { id: "todos", label: "Todos" },
    { id: "cumpleanos", label: "Cumpleaños" },
    { id: "bodas", label: "Bodas" },
    { id: "comuniones", label: "Comuniones" },
    { id: "bautizos", label: "Bautizos" },
    { id: "profes", label: "Profes y Maestras" }
  ],

  themes: [
    "Unicornios",
    "Bluey",
    "Safari y Selva",
    "Fútbol",
    "Princesas / Frozen",
    "Super Mario & Luigi",
    "Mickey & Minnie",
    "Pokémon",
    "Toy Story",
    "Floral / Botánico (Boda)",
    "Comunión Clásica",
    "Bautizo Dulce",
    "Regalo Fin de Curso / Profe",
    "Temática 100% a medida"
  ],

  // Artículos individuales con PVP oficial del Excel
  products: [
    {
      id: "cuaderno-colorear",
      code: "SITA_PRODUCTO_001",
      name: "Cuaderno de colorear",
      price: 1.50,
      category: ["cumpleanos", "bodas", "comuniones", "bautizos"],
      shortDesc: "Portada y dibujos interiores adaptados al personaje o temática de tu fiesta.",
      image: "assets/img/prod-cuaderno-colorear.png"
    },
    {
      id: "caja-pinturas",
      code: "SITA_PRODUCTO_002",
      name: "Caja de pinturas",
      price: 1.00,
      category: ["cumpleanos", "bodas", "comuniones", "bautizos"],
      shortDesc: "Cajita kraft con lápices de colores y etiqueta personalizada con nombre y fecha.",
      image: "assets/img/prod-caja-pinturas.png"
    },
    {
      id: "yoyo",
      code: "SITA_PRODUCTO_003",
      name: "Yoyó de madera",
      price: 1.50,
      category: ["cumpleanos", "comuniones", "bautizos"],
      shortDesc: "Yoyó clásico de madera natural con etiqueta redonda personalizada a juego.",
      image: "assets/img/prod-yoyo.png"
    },
    {
      id: "set-escritorio",
      code: "SITA_PRODUCTO_004",
      name: "Set de escritorio kraft",
      price: 2.00,
      category: ["cumpleanos", "bodas", "comuniones"],
      shortDesc: "Estuche kraft eco con lápices, regla de madera, goma y sacapuntas personalizados.",
      image: "assets/img/prod-set-escritorio.png"
    },
    {
      id: "libreta-scrapy",
      code: "SITA_PRODUCTO_005",
      name: "Libreta Scrapy",
      price: 2.00,
      category: ["cumpleanos", "comuniones"],
      shortDesc: "Libreta mágica de hojas negras para rascar y dibujar con punzón de madera.",
      image: "assets/img/prod-libreta-scrapy.png"
    },
    {
      id: "libreta-rayas",
      code: "SITA_PRODUCTO_007",
      name: "Libreta de rayas",
      price: 1.50,
      category: ["cumpleanos", "bodas", "comuniones"],
      shortDesc: "Cuaderno de tapas kraft con diseño personalizado ideal para niños y mayores.",
      image: "assets/img/prod-libreta-rayas.png"
    },
    {
      id: "pompero",
      code: "SITA_PRODUCTO_009",
      name: "Pompero personalizado",
      price: 2.00,
      category: ["cumpleanos", "bodas", "bautizos"],
      shortDesc: "Pompero vestido con etiqueta de la temática elegida para llenar de magia la fiesta.",
      image: "assets/img/prod-pompero.jpg"
    },
    {
      id: "triptico",
      code: "SITA_PRODUCTO_015",
      name: "Tríptico para colorear",
      price: 0.50,
      category: ["cumpleanos", "bautizos", "comuniones"],
      shortDesc: "Formato desplegable ligero y económico con ilustraciones de la temática.",
      image: "assets/img/prod-cuaderno-colorear.png"
    },
    {
      id: "decoracion-cumple",
      code: "SITA_PRODUCTO_008",
      name: "Decoración cumpleaños",
      price: null,
      category: ["cumpleanos"],
      shortDesc: "Vasos x10, invitaciones x10, cartel de bienvenida, banderín, toppers e invitación digital.",
      image: "assets/img/prod-decoracion.jpg"
    },
    {
      id: "recordatorios",
      code: "SITA_PRODUCTO_006",
      name: "Recordatorios con sobre kraft",
      price: null,
      category: ["comuniones", "bautizos", "bodas"],
      shortDesc: "Tarjetón fotográfico o ilustrado presentado en sobre kraft artesanal a juego.",
      image: "assets/img/prod-recordatorios.png"
    },
    {
      id: "botella-maestra",
      code: "SITA_PRODUCTO_010",
      name: "Botella personalizada profe",
      price: 12.00,
      category: ["profes"],
      shortDesc: "Botella de cristal con tapa de bambú y vinilo impermeable personalizado.",
      image: "assets/img/hero-comunion-hugo.png"
    },
    {
      id: "cuaderno-maestra",
      code: "SITA_PRODUCTO_011",
      name: "Cuaderno maestra",
      price: 12.00,
      category: ["profes"],
      shortDesc: "Cuaderno forrado y personalizado para regalar a la profe al final de curso.",
      image: "assets/img/prod-libreta-rayas.png"
    }
  ],

  // Packs oficiales cerrados del Excel con su precio de pack y ahorro
  packs: [
    {
      id: "pack-economico",
      code: "SITA_PACK_015",
      name: "Pack Económico",
      subtitle: "Tríptico para colorear + caja de pinturas + bolsa",
      price: 1.30,
      separatePrice: 1.60,
      items: ["triptico", "caja-pinturas"],
      image: "assets/img/prod-caja-pinturas.png",
      eventDefault: "Cumpleaños",
      tag: "Más vendido",
      isSingleUnit: false
    },
    {
      id: "pack-colorear",
      code: "SITA_PACK_001",
      name: "Pack Colorear",
      subtitle: "Cuaderno de colorear + caja de pinturas + bolsa",
      price: 2.50,
      separatePrice: 2.60,
      items: ["cuaderno-colorear", "caja-pinturas"],
      image: "assets/img/prod-cuaderno-colorear.png",
      eventDefault: "Cumpleaños",
      tag: "Favorito",
      isSingleUnit: false
    },
    {
      id: "pack-clasico",
      code: "SITA_PACK_016",
      name: "Pack Clásico Yoyó",
      subtitle: "Cuaderno de colorear + pinturas + yoyó de madera",
      price: 3.00,
      separatePrice: 4.00,
      items: ["cuaderno-colorear", "caja-pinturas", "yoyo"],
      image: "assets/img/encargo-ines-1.png",
      eventDefault: "Cumpleaños",
      tag: "Ahorra 1,00 €/ud",
      isSingleUnit: false
    },
    {
      id: "pack-escribir",
      code: "SITA_PACK_002",
      name: "Pack Escribir",
      subtitle: "Libreta de rayas kraft + set de escritorio + bolsa",
      price: 3.20,
      separatePrice: 3.60,
      items: ["libreta-rayas", "set-escritorio"],
      image: "assets/img/encargo-boda-1.png",
      eventDefault: "Boda",
      tag: "Ideal Bodas y Comuniones",
      isSingleUnit: false
    },
    {
      id: "pack-scrapy",
      code: "SITA_PACK_007",
      name: "Pack Scrapy",
      subtitle: "Cuaderno de colorear + pinturas + libreta scrapy + bolsa",
      price: 4.00,
      separatePrice: 4.60,
      items: ["cuaderno-colorear", "caja-pinturas", "libreta-scrapy"],
      image: "assets/img/prod-libreta-scrapy.png",
      eventDefault: "Cumpleaños",
      tag: "Ahorra 0,60 €/ud",
      isSingleUnit: false
    },
    {
      id: "pack-pompero",
      code: "SITA_PACK_010",
      name: "Pack Pompero",
      subtitle: "Cuaderno de colorear + pinturas + pompero + bolsa",
      price: 4.00,
      separatePrice: 4.60,
      items: ["cuaderno-colorear", "caja-pinturas", "pompero"],
      image: "assets/img/prod-pompero.jpg",
      eventDefault: "Cumpleaños",
      tag: "Ahorra 0,60 €/ud",
      isSingleUnit: false
    },
    {
      id: "pack-fiesta",
      code: "SITA_PACK_005",
      name: "Pack Fiesta Completo",
      subtitle: "Cuaderno + pinturas + set de escritorio + libreta scrapy + bolsa",
      price: 5.50,
      separatePrice: 6.60,
      items: ["cuaderno-colorear", "caja-pinturas", "set-escritorio", "libreta-scrapy"],
      image: "assets/img/encargo-leo-1.png",
      eventDefault: "Cumpleaños",
      tag: "Ahorra 1,10 €/ud",
      isSingleUnit: false
    },
    {
      id: "pack-maestra",
      code: "SITA_PACK_012",
      name: "Pack Regalo Maestra",
      subtitle: "Botella cristal + cuaderno maestra + bote caramelos + marcapáginas",
      price: 25.00,
      separatePrice: 28.65,
      items: ["botella-maestra", "cuaderno-maestra"],
      image: "assets/img/hero-comunion-hugo.png",
      eventDefault: "Fin de curso / Profe",
      tag: "Desde 1 unidad",
      isSingleUnit: true
    }
  ],

  // Packs extra para reconocimiento automático en el configurador
  extraPackRules: [
    {
      id: "pack-mayores",
      name: "Pack Niños Mayores",
      price: 2.50,
      separatePrice: 3.60,
      items: ["set-escritorio", "cuaderno-colorear"]
    },
    {
      id: "pack-edu",
      name: "Pack Escritorio y Yoyó",
      price: 3.20,
      separatePrice: 3.60,
      items: ["set-escritorio", "yoyo"]
    },
    {
      id: "pack-super-fiesta",
      name: "Pack Super Fiesta",
      price: 5.50,
      separatePrice: 6.60,
      items: ["cuaderno-colorear", "caja-pinturas", "pompero", "libreta-scrapy"]
    },
    {
      id: "pack-top",
      name: "Pack Top (6 artículos)",
      price: 7.50,
      separatePrice: 9.60,
      items: ["cuaderno-colorear", "caja-pinturas", "set-escritorio", "libreta-scrapy", "yoyo", "libreta-rayas"]
    }
  ],

  encargos: [
    {
      id: "cumple-ines",
      title: "Cumpleaños de Inés",
      event: "Cumpleaños · 5 años",
      items: "Pack Clásico: Cuaderno de colorear, caja de pinturas y yoyó personalizado",
      priceRef: "3,00 €/ud",
      imgClosed: "assets/img/encargo-ines-1.png",
      imgOpen: "assets/img/encargo-ines-2.png",
      presetIds: ["cuaderno-colorear", "caja-pinturas", "yoyo"],
      presetEvent: "Cumpleaños",
      presetTheme: "Princesas / Frozen"
    },
    {
      id: "boda-silvia-victor",
      title: "Boda Silvia y Víctor",
      event: "Boda · Detalle invitados",
      items: "Pack Escribir: Libreta de rayas kraft y set de escritorio personalizado",
      priceRef: "3,20 €/ud",
      imgClosed: "assets/img/encargo-boda-1.png",
      imgOpen: "assets/img/encargo-boda-2.png",
      presetIds: ["libreta-rayas", "set-escritorio"],
      presetEvent: "Boda",
      presetTheme: "Floral / Botánico (Boda)"
    },
    {
      id: "cumple-leo",
      title: "Cumpleaños de Leo",
      event: "Cumpleaños · 7 años",
      items: "Pack Fiesta Completo: Cuaderno, pinturas, set de escritorio y libreta scrapy",
      priceRef: "5,50 €/ud",
      imgClosed: "assets/img/encargo-leo-1.png",
      imgOpen: "assets/img/encargo-leo-2.png",
      presetIds: ["cuaderno-colorear", "caja-pinturas", "set-escritorio", "libreta-scrapy"],
      presetEvent: "Cumpleaños",
      presetTheme: "Fútbol"
    }
  ],

  formatEur(amount) {
    return amount.toFixed(2).replace(".", ",") + " €";
  },

  // Calcula el precio exacto aplicando automáticamente tarifa de Pack Cerrado y -10% (>20 uds)
  calculateQuote(selectedIdsSet, quantity, activeSpecialPack = null) {
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const ids = Array.from(selectedIdsSet).sort();

    if (activeSpecialPack) {
      const subtotal = activeSpecialPack.price * qty;
      const discountApplied = qty >= this.rules.volumeDiscountMinQty;
      const discountAmount = discountApplied ? subtotal * this.rules.volumeDiscountRate : 0;
      const total = subtotal - discountAmount;
      return {
        matchedPack: activeSpecialPack,
        unitPrice: activeSpecialPack.price,
        savingsPerUnit: Math.max(0, (activeSpecialPack.separatePrice || activeSpecialPack.price) - activeSpecialPack.price),
        hasConsultItems: false,
        subtotal,
        discountApplied,
        discountAmount,
        total,
        meetsMinimum: total >= this.rules.minOrderEur
      };
    }

    const allPacks = [...this.packs.filter(p => !p.isSingleUnit), ...this.extraPackRules];
    const matchedPack = allPacks.find(p => {
      const pIds = [...p.items].sort();
      return pIds.length === ids.length && pIds.every((v, i) => v === ids[i]);
    }) || null;

    const selectedProducts = this.products.filter(p => selectedIdsSet.has(p.id));
    const hasConsultItems = selectedProducts.some(p => p.price === null);

    let unitPrice = 0;
    let savingsPerUnit = 0;

    if (matchedPack) {
      unitPrice = matchedPack.price;
      savingsPerUnit = Math.max(0, (matchedPack.separatePrice || matchedPack.price) - matchedPack.price);
    } else {
      const pricedItems = selectedProducts.filter(p => typeof p.price === "number");
      unitPrice = pricedItems.reduce((sum, p) => sum + p.price, 0);
      if (pricedItems.length >= 2) {
        unitPrice += this.rules.packBagPrice;
      }
    }

    const subtotal = unitPrice * qty;
    const discountApplied = qty >= this.rules.volumeDiscountMinQty && subtotal > 0;
    const discountAmount = discountApplied ? subtotal * this.rules.volumeDiscountRate : 0;
    const total = subtotal - discountAmount;

    return {
      matchedPack,
      unitPrice,
      savingsPerUnit,
      hasConsultItems,
      subtotal,
      discountApplied,
      discountAmount,
      total,
      meetsMinimum: total >= this.rules.minOrderEur || hasConsultItems
    };
  },

  buildWhatsAppUrl(config, quote) {
    const hour = new Date().getHours();
    const greeting = hour < 14 ? "Buenos días" : hour < 20 ? "Buenas tardes" : "Buenas noches";
    const itemsText = config.items.length
      ? config.items.map(name => `• ${name}`).join("\n")
      : "• A definir juntos";

    const packHeader = quote.matchedPack
      ? `*Pack elegido:* ${quote.matchedPack.name} (${this.formatEur(quote.unitPrice)}/ud)`
      : `*Configuración:* Pack a medida${quote.unitPrice > 0 ? ` (${this.formatEur(quote.unitPrice)}/ud)` : ""}`;

    const priceLine = quote.total > 0
      ? `*Total estimado:* ${this.formatEur(quote.total)}${quote.discountApplied ? " (incluye -10% por más de 20 uds)" : ""}${quote.hasConsultItems ? " + artículos a medida" : ""}`
      : `*Presupuesto:* A medida`;

    const lines = [
      `${greeting}, Sita Celebraciones.`,
      `Me gustaría pedir presupuesto desde la web para este pack personalizado:`,
      ``,
      `*Evento:* ${config.event || "Por definir"}`,
      `*Temática:* ${config.theme || "A medida"}`,
      `*Nombre / Texto:* ${config.customText || "Por definir"}`,
      `*Cantidad:* ${config.quantity || 20} unidades`,
      config.date ? `*Fecha del evento:* ${config.date}` : null,
      ``,
      packHeader,
      itemsText,
      ``,
      priceLine,
      config.notes ? `*Notas:* ${config.notes}` : null
    ].filter(Boolean).join("\n");

    return `https://wa.me/${this.brand.whatsappNumber}?text=${encodeURIComponent(lines)}`;
  }
};
