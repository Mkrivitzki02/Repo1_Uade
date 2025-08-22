// Datos de productos
const productos = [
    // Arte, Librería y Mercería - Productos adicionales
    {
        id: 16,
        categoria: "Arte y Librería",
        nombre: "Set Acuarelas Profesional",
        precio: 79.99,
        imagen: "https://picsum.photos/400/400?art=4",
        descripcion: "36 colores, incluye pinceles de agua y paleta mezcladora"
    },
    {
        id: 17,
        categoria: "Arte y Librería",
        nombre: "Caballete de Estudio",
        precio: 149.99,
        imagen: "https://picsum.photos/400/400?art=5",
        descripcion: "Madera de haya, altura ajustable, plegable"
    },
    {
        id: 18,
        categoria: "Arte y Librería",
        nombre: "Set Marcadores Artísticos",
        precio: 64.99,
        imagen: "https://picsum.photos/400/400?art=6",
        descripcion: "60 colores, doble punta, base alcohol"
    },
    {
        id: 19,
        categoria: "Arte y Librería",
        nombre: "Kit Scrapbooking Deluxe",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?art=7",
        descripcion: "200+ piezas, papel decorativo, stickers y herramientas"
    },
    {
        id: 20,
        categoria: "Arte y Librería",
        nombre: "Máquina de Coser Portátil",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?art=8",
        descripcion: "12 puntadas, pantalla LED, incluye accesorios"
    },
    {
        id: 21,
        categoria: "Arte y Librería",
        nombre: "Set Lápices de Colores",
        precio: 45.99,
        imagen: "https://picsum.photos/400/400?art=9",
        descripcion: "72 colores, calidad profesional, estuche metálico"
    },
    {
        id: 22,
        categoria: "Arte y Librería",
        nombre: "Kit de Encuadernación",
        precio: 75.99,
        imagen: "https://picsum.photos/400/400?art=10",
        descripcion: "Herramientas completas para encuadernación artesanal"
    },
    {
        id: 23,
        categoria: "Arte y Librería",
        nombre: "Set de Arcilla Polimérica",
        precio: 34.99,
        imagen: "https://picsum.photos/400/400?art=11",
        descripcion: "30 colores, herramientas y horno pequeño"
    },
    {
        id: 24,
        categoria: "Arte y Librería",
        nombre: "Tableta de Dibujo Digital",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?art=12",
        descripcion: "Area activa A4, 8192 niveles de presión"
    },
    {
        id: 25,
        categoria: "Arte y Librería",
        nombre: "Kit de Caligrafía",
        precio: 59.99,
        imagen: "https://picsum.photos/400/400?art=13",
        descripcion: "12 plumillas, 4 portaplumas, tintas y papel especial"
    },

    // Autos, Motos y Otros - Productos adicionales
    {
        id: 26,
        categoria: "Autos y Motos",
        nombre: "GPS Navegador Premium",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?auto=2",
        descripcion: "Pantalla 7\", mapas actualizados, modo camión"
    },
    {
        id: 27,
        categoria: "Autos y Motos",
        nombre: "Compresor de Aire Portátil",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?auto=3",
        descripcion: "Digital, 12V, luz LED, múltiples adaptadores"
    },
    {
        id: 28,
        categoria: "Autos y Motos",
        nombre: "Batería de Litio Moto",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?moto=2",
        descripcion: "Ultraligera, alta potencia, mayor durabilidad"
    },
    {
        id: 29,
        categoria: "Autos y Motos",
        nombre: "Kit de Herramientas Auto",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?auto=4",
        descripcion: "225 piezas, maletín profesional, calidad premium"
    },
    {
        id: 30,
        categoria: "Autos y Motos",
        nombre: "Alarma Moto GPS",
        precio: 149.99,
        imagen: "https://picsum.photos/400/400?moto=3",
        descripcion: "Seguimiento tiempo real, sensor movimiento"
    },
    {
        id: 31,
        categoria: "Autos y Motos",
        nombre: "Cámara Dashcam Dual",
        precio: 179.99,
        imagen: "https://picsum.photos/400/400?auto=5",
        descripcion: "4K frontal, HD trasera, visión nocturna"
    },
    {
        id: 32,
        categoria: "Autos y Motos",
        nombre: "Guantes Moto Pro",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?moto=4",
        descripcion: "Touchscreen, protección nudillos, impermeables"
    },
    {
        id: 33,
        categoria: "Autos y Motos",
        nombre: "Cargador Batería Auto",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?auto=6",
        descripcion: "Inteligente, multifunción, pantalla LCD"
    },
    {
        id: 34,
        categoria: "Autos y Motos",
        nombre: "Intercomunicador Moto",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?moto=5",
        descripcion: "Bluetooth 5.0, 1200m, hasta 6 riders"
    },
    {
        id: 35,
        categoria: "Autos y Motos",
        nombre: "Asiento Moto Gel",
        precio: 119.99,
        imagen: "https://picsum.photos/400/400?moto=6",
        descripcion: "Ergonómico, impermeable, universal"
    },

    // Bebés - Productos adicionales
    {
        id: 36,
        categoria: "Bebés",
        nombre: "Cambiador Portátil",
        precio: 49.99,
        imagen: "https://picsum.photos/400/400?baby=3",
        descripcion: "Plegable, impermeable, múltiples bolsillos"
    },
    {
        id: 37,
        categoria: "Bebés",
        nombre: "Esterilizador UV",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?baby=4",
        descripcion: "6 biberones, esterilización en 5 minutos"
    },
    {
        id: 38,
        categoria: "Bebés",
        nombre: "Gimnasio Actividades",
        precio: 79.99,
        imagen: "https://picsum.photos/400/400?baby=5",
        descripcion: "Música, luces, 5 juguetes colgantes"
    },
    {
        id: 39,
        categoria: "Bebés",
        nombre: "Silla Auto 360°",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?baby=6",
        descripcion: "Giratoria, grupo 0+/1/2/3, Isofix"
    },
    {
        id: 40,
        categoria: "Bebés",
        nombre: "Cuna Colecho",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?baby=7",
        descripcion: "7 alturas, ruedas con freno, mosquitera"
    },
    {
        id: 41,
        categoria: "Bebés",
        nombre: "Calentador Biberones",
        precio: 59.99,
        imagen: "https://picsum.photos/400/400?baby=8",
        descripcion: "Digital, temporizador, mantiene temperatura"
    },
    {
        id: 42,
        categoria: "Bebés",
        nombre: "Mochila Pañalera",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?baby=9",
        descripcion: "USB, cambiador incluido, 18 bolsillos"
    },
    {
        id: 43,
        categoria: "Bebés",
        nombre: "Andador Multifunción",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?baby=10",
        descripcion: "Centro actividades, música, altura ajustable"
    },
    {
        id: 44,
        categoria: "Bebés",
        nombre: "Set Seguridad Hogar",
        precio: 45.99,
        imagen: "https://picsum.photos/400/400?baby=11",
        descripcion: "24 piezas, protectores enchufes y esquinas"
    },
    {
        id: 45,
        categoria: "Bebés",
        nombre: "Hamaca Balance",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?baby=12",
        descripcion: "Bluetooth, 5 velocidades, control remoto"
    },

    // Belleza y Cuidado Personal - Productos adicionales
    {
        id: 46,
        categoria: "Belleza",
        nombre: "Plancha Pelo Pro",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?beauty=3",
        descripcion: "Placas titanio, temperatura LCD, iones"
    },
    {
        id: 47,
        categoria: "Belleza",
        nombre: "Set Skincare Coreano",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?beauty=4",
        descripcion: "10 pasos, productos premium"
    },
    {
        id: 48,
        categoria: "Belleza",
        nombre: "Depiladora IPL",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?beauty=5",
        descripcion: "500000 pulsos, 5 niveles, sensor piel"
    },
    {
        id: 49,
        categoria: "Belleza",
        nombre: "Cepillo Facial Sónico",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?beauty=6",
        descripcion: "5 modos, impermeable, inductivo"
    },
    {
        id: 50,
        categoria: "Belleza",
        nombre: "Set Manicura Pro",
        precio: 79.99,
        imagen: "https://picsum.photos/400/400?beauty=7",
        descripcion: "Lámpara UV/LED, 20 herramientas"
    },
    {
        id: 51,
        categoria: "Belleza",
        nombre: "Masajeador Facial",
        precio: 59.99,
        imagen: "https://picsum.photos/400/400?beauty=8",
        descripcion: "Jade, doble rodillo, gua sha"
    },
    {
        id: 52,
        categoria: "Belleza",
        nombre: "Rizador Automático",
        precio: 149.99,
        imagen: "https://picsum.photos/400/400?beauty=9",
        descripcion: "Cerámica, 6 temporizadores, rotación dual"
    },
    {
        id: 53,
        categoria: "Belleza",
        nombre: "Set Brochas Premium",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?beauty=10",
        descripcion: "15 brochas, pelo sintético, estuche"
    },
    {
        id: 54,
        categoria: "Belleza",
        nombre: "Spa Pies Burbujas",
        precio: 69.99,
        imagen: "https://picsum.photos/400/400?beauty=11",
        descripcion: "Masaje, calor, aromaterapia"
    },
    {
        id: 55,
        categoria: "Belleza",
        nombre: "Afeitadora 5 en 1",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?beauty=12",
        descripcion: "Wet&Dry, carga rápida, 5 cabezales"
    },

    // Celulares y Teléfonos - Productos adicionales
    {
        id: 56,
        categoria: "Celulares",
        nombre: "SmartPhone Ultra 5G",
        precio: 1299.99,
        imagen: "https://picsum.photos/400/400?phone=3",
        descripcion: "12GB RAM, 512GB, cámara 200MP"
    },
    {
        id: 57,
        categoria: "Celulares",
        nombre: "PowerBank 30000mAh",
        precio: 79.99,
        imagen: "https://picsum.photos/400/400?phone=4",
        descripcion: "Carga rápida 65W, pantalla LED"
    },
    {
        id: 58,
        categoria: "Celulares",
        nombre: "Ring Light Pro",
        precio: 49.99,
        imagen: "https://picsum.photos/400/400?phone=5",
        descripcion: "12\", RGB, control remoto"
    },
    {
        id: 59,
        categoria: "Celulares",
        nombre: "Gimbal Estabilizador",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?phone=6",
        descripcion: "3 ejes, seguimiento facial, plegable"
    },
    {
        id: 60,
        categoria: "Celulares",
        nombre: "Kit Lentes Smartphone",
        precio: 45.99,
        imagen: "https://picsum.photos/400/400?phone=7",
        descripcion: "Macro, gran angular, ojo de pez"
    },
    {
        id: 61,
        categoria: "Celulares",
        nombre: "SmartWatch Pro",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?phone=8",
        descripcion: "ECG, SpO2, 45 días batería"
    },
    {
        id: 62,
        categoria: "Celulares",
        nombre: "Dock Station 10-en-1",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?phone=9",
        descripcion: "HDMI, USB-C, carga inalámbrica"
    },
    {
        id: 63,
        categoria: "Celulares",
        nombre: "Carcasa Antigolpes",
        precio: 39.99,
        imagen: "https://picsum.photos/400/400?phone=10",
        descripcion: "Militar grade, MagSafe compatible"
    },
    {
        id: 64,
        categoria: "Celulares",
        nombre: "Micrófono Lavalier",
        precio: 29.99,
        imagen: "https://picsum.photos/400/400?phone=11",
        descripcion: "Doble cabezal, reducción ruido"
    },
    {
        id: 65,
        categoria: "Celulares",
        nombre: "Soporte Auto MagSafe",
        precio: 49.99,
        imagen: "https://picsum.photos/400/400?phone=12",
        descripcion: "Carga 15W, sensor infrarrojo"
    },

    // Computación - Productos adicionales
    {
        id: 66,
        categoria: "Computación",
        nombre: "GPU RTX 4080",
        precio: 899.99,
        imagen: "https://picsum.photos/400/400?pc=3",
        descripcion: "16GB GDDR6X, Ray Tracing"
    },
    {
        id: 67,
        categoria: "Computación",
        nombre: "SSD NVMe 2TB",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?pc=4",
        descripcion: "7000MB/s lectura, Gen4"
    },
    {
        id: 68,
        categoria: "Computación",
        nombre: "Teclado Mecánico RGB",
        precio: 149.99,
        imagen: "https://picsum.photos/400/400?pc=5",
        descripcion: "Switches Cherry MX, macro keys"
    },
    {
        id: 69,
        categoria: "Computación",
        nombre: "Mouse Gaming Pro",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?pc=6",
        descripcion: "26000 DPI, 11 botones, wireless"
    },
    {
        id: 70,
        categoria: "Computación",
        nombre: "Webcam 4K Pro",
        precio: 199.99,
        imagen: "https://picsum.photos/400/400?pc=7",
        descripcion: "60fps, HDR, micrófono dual"
    },
    {
        id: 71,
        categoria: "Computación",
        nombre: "RAM DDR5 32GB",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?pc=8",
        descripcion: "6000MHz, RGB, dual channel"
    },
    {
        id: 72,
        categoria: "Computación",
        nombre: "Dock Station 12-en-1",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?pc=9",
        descripcion: "Thunderbolt 4, 8K, 100W PD"
    },
    {
        id: 73,
        categoria: "Computación",
        nombre: "Cooler CPU AIO",
        precio: 179.99,
        imagen: "https://picsum.photos/400/400?pc=10",
        descripcion: "360mm, LCD display, RGB"
    },
    {
        id: 74,
        categoria: "Computación",
        nombre: "UPS Gaming 1500VA",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?pc=11",
        descripcion: "Senoidal pura, LCD, USB"
    },
    {
        id: 75,
        categoria: "Computación",
        nombre: "Capturadora 4K60",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?pc=12",
        descripcion: "HDR, Pass-through, USB-C"
    },

    // Consolas y Videojuegos - Productos adicionales
    {
        id: 76,
        categoria: "Gaming",
        nombre: "VR Headset Pro",
        precio: 499.99,
        imagen: "https://picsum.photos/400/400?gaming=3",
        descripcion: "4K por ojo, wireless, 120Hz"
    },
    {
        id: 77,
        categoria: "Gaming",
        nombre: "Control Pro Wireless",
        precio: 169.99,
        imagen: "https://picsum.photos/400/400?gaming=4",
        descripcion: "Adaptativo, vibración HD, RGB"
    },
    {
        id: 78,
        categoria: "Gaming",
        nombre: "Arcade Stick Premium",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?gaming=5",
        descripcion: "Sanwa, LED, compatible todo"
    },
    {
        id: 79,
        categoria: "Gaming",
        nombre: "Volante Racing Pro",
        precio: 399.99,
        imagen: "https://picsum.photos/400/400?gaming=6",
        descripcion: "Force Feedback, pedales metal"
    },
    {
        id: 80,
        categoria: "Gaming",
        nombre: "Stream Deck XL",
        precio: 249.99,
        imagen: "https://picsum.photos/400/400?gaming=7",
        descripcion: "32 teclas LCD, perfil auto"
    },
    {
        id: 81,
        categoria: "Gaming",
        nombre: "Micrófono Gaming RGB",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?gaming=8",
        descripcion: "Condensador, shock mount, filtro"
    },
    {
        id: 82,
        categoria: "Gaming",
        nombre: "Base Refrigeración",
        precio: 79.99,
        imagen: "https://picsum.photos/400/400?gaming=9",
        descripcion: "6 ventiladores, RGB, 7 alturas"
    },
    {
        id: 83,
        categoria: "Gaming",
        nombre: "Alfombrilla RGB XL",
        precio: 49.99,
        imagen: "https://picsum.photos/400/400?gaming=10",
        descripcion: "900x400mm, USB pass-through"
    },
    {
        id: 84,
        categoria: "Gaming",
        nombre: "Soporte Auriculares RGB",
        precio: 39.99,
        imagen: "https://picsum.photos/400/400?gaming=11",
        descripcion: "USB hub, sincro RGB, wireless"
    },
    {
        id: 85,
        categoria: "Gaming",
        nombre: "Kit Stream Pro",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?gaming=12",
        descripcion: "Cámara+Mic+Luz, todo en uno"
    },
    // Arte, Librería y Mercería
    {
        id: 1,
        categoria: "Arte y Librería",
        nombre: "Set de Pinceles Profesionales",
        precio: 45.99,
        imagen: "https://picsum.photos/400/400?art=1",
        descripcion: "Set de 24 pinceles profesionales para óleo y acrílico"
    },
    {
        id: 2,
        categoria: "Arte y Librería",
        nombre: "Cuaderno Artístico A3",
        precio: 29.99,
        imagen: "https://picsum.photos/400/400?art=2",
        descripcion: "300g/m² papel texturizado, ideal para acuarela"
    },
    {
        id: 3,
        categoria: "Arte y Librería",
        nombre: "Kit de Costura Premium",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?art=3",
        descripcion: "Kit completo con hilos, agujas y accesorios"
    },

    // Autos, Motos y Otros
    {
        id: 4,
        categoria: "Autos y Motos",
        nombre: "Casco Modular GT",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?moto=1",
        descripcion: "Casco homologado con doble visor y bluetooth"
    },
    {
        id: 5,
        categoria: "Autos y Motos",
        nombre: "Scanner Automotriz Pro",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?auto=1",
        descripcion: "Diagnóstico completo para todas las marcas"
    },

    // Bebés
    {
        id: 6,
        categoria: "Bebés",
        nombre: "Cochecito 3-en-1",
        precio: 499.99,
        imagen: "https://picsum.photos/400/400?baby=1",
        descripcion: "Convertible en silla y porta bebé, incluye accesorios"
    },
    {
        id: 7,
        categoria: "Bebés",
        nombre: "Monitor Inteligente",
        precio: 159.99,
        imagen: "https://picsum.photos/400/400?baby=2",
        descripcion: "Cámara HD, sensor de temperatura y audio bidireccional"
    },

    // Belleza y Cuidado Personal
    {
        id: 8,
        categoria: "Belleza",
        nombre: "Set de Maquillaje Profesional",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?beauty=1",
        descripcion: "Paleta de 48 colores y brochas de primera calidad"
    },
    {
        id: 9,
        categoria: "Belleza",
        nombre: "Secador Iónico Digital",
        precio: 89.99,
        imagen: "https://picsum.photos/400/400?beauty=2",
        descripcion: "2200W, tecnología iónica y 3 temperaturas"
    },

    // Celulares y Teléfonos
    {
        id: 10,
        categoria: "Celulares",
        nombre: "Smartphone XZ Pro",
        precio: 899.99,
        imagen: "https://picsum.photos/400/400?phone=1",
        descripcion: "8GB RAM, 256GB, cámara 108MP, 5G"
    },
    {
        id: 11,
        categoria: "Celulares",
        nombre: "Auriculares TWS Plus",
        precio: 129.99,
        imagen: "https://picsum.photos/400/400?phone=2",
        descripcion: "Cancelación activa de ruido y 30h de batería"
    },

    // Computación
    {
        id: 12,
        categoria: "Computación",
        nombre: "Laptop Pro Max",
        precio: 1499.99,
        imagen: "img/laptop.jpg",
        descripcion: "Intel i9, 32GB RAM, RTX 4070, SSD 1TB"
    },
    {
        id: 13,
        categoria: "Computación",
        nombre: "Monitor Curvo Gaming",
        precio: 399.99,
        imagen: "https://picsum.photos/400/400?pc=2",
        descripcion: "34\" Ultrawide, 165Hz, 1ms, HDR"
    },

    // Consolas y Videojuegos
    {
        id: 14,
        categoria: "Gaming",
        nombre: "Consola NextGen Pro",
        precio: 599.99,
        imagen: "https://picsum.photos/400/400?gaming=1",
        descripcion: "8K, Ray Tracing, 1TB SSD, Control Inalámbrico"
    },
    {
        id: 15,
        categoria: "Gaming",
        nombre: "Silla Gamer Elite",
        precio: 299.99,
        imagen: "https://picsum.photos/400/400?gaming=2",
        descripcion: "Ergonómica, reclinable 180°, soporte lumbar"
    }
];
