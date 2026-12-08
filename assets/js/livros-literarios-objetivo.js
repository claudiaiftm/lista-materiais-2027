    const catalog = [
      {
        id: "ensino-infantil",
        name: "Ensino Infantil",
        grades: [
          { id: "maternal-i", name: "Maternal I", age: "faixa etária de 1 a 2 anos", books: [
            {
              id: "da-cabeca-aos-pes",
              title: "Da Cabeça aos Pés",
              author: "Eric Carle",
              publisher: "Companhia das Letrinhas",
              isbn: "9786554851916",
              coverUrl: "assets/images/capas/MI1.jpg",
              amazonUrl: "https://www.amazon.com.br/cabe%C3%A7a-aos-p%C3%A9s-Eric-Carle/dp/6554851917?dib=eyJ2IjoiMSJ9.9yy8mowb0zTgsQEfieIrAQ.PXzLDlRkqGaW1ZRd0urN6h9tV1mT16X2eSEURRKkMaA&dib_tag=se&keywords=Da+Cabe%C3%A7a+aos+P%C3%A9s+9786554851916&qid=1796570111&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=755863084d44cd68bb6f56ba5fad9566&ref_=as_li_ss_tl",
              coverClass: "cover-morning"
            },
            {
              id: "urso-marrom-urso-marrom",
              title: "Urso Marrom, Urso Marrom, O Que Você Vê Lá?",
              author: "Bill Martin Jr. e Eric Carle",
              publisher: "Companhia das Letrinhas",
              isbn: "9786554851046",
              coverUrl: "assets/images/capas/MI2.jpg",
              amazonUrl: "https://www.amazon.com.br/Urso-marrom-urso-que-voc%C3%AA/dp/6554851046?dib=eyJ2IjoiMSJ9.KyZw9AL9f44tDnTmYkXajA.RYlBvZ3KGrGJUDt_ewJCZXTWBhs4Pyq4Kp2J4oKdolo&dib_tag=se&keywords=Urso+Marrom%2C+Urso+Marrom%2C+O+Que+Voc%C3%AA+V%C3%AA+L%C3%A1%3F+9786554851046&qid=1796570343&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=ce5a0d64582592bfb9af9d137bbc4f46&ref_=as_li_ss_tl",
              coverClass: "cover-bear"
            }
          ] },
          { id: "maternal-ii", name: "Maternal II", age: "faixa etária de 2 a 3 anos", books: [
            {
              id: "cade-os-bichos",
              title: "Cadê os Bichos?",
              author: "Cris Eich",
              publisher: "Bamboozinho",
              isbn: "9788593655661",
              coverUrl: "assets/images/capas/MII1.jpeg",
              amazonUrl: "https://www.amazon.com.br/Cad%C3%AA-os-Bichos-Cris-Eich/dp/8593655661?dib=eyJ2IjoiMSJ9.9mE1Nx6362avl9Xqn4XP9A.LSALi8BHf7sCtqhXbJVnmmQgE9niYbSyyVIN843WJq8&dib_tag=se&keywords=Cad%C3%AA+os+Bichos%3F+9788593655661&qid=1796571458&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=40ea6f0f0bff036dbfff3a869fc22a90&ref_=as_li_ss_tl",
              coverClass: "cover-animals"
            },
            {
              id: "caixa-de-brincar",
              title: "Caixa de Brincar",
              author: "Leninha Lacerda",
              publisher: "Panda Books",
              isbn: "9788578886745",
              coverUrl: "assets/images/capas/MII2.jpeg",
              amazonUrl: "https://www.amazon.com.br/Caixa-brincar-Leninha-Lacerda/dp/8578886747?dib=eyJ2IjoiMSJ9.tVt63Kbop7mWxaLDpuw3DkkkM6vI0y_EBagv-Lz6iV7GjHj071QN20LucGBJIEps.2B99AnL0y4Pt449n_XOY3hzpThAv0_YzAaUQl3MhQrQ&dib_tag=se&keywords=Caixa+de+Brincar+9788578886745&qid=1796570759&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=2b8379ce85ca87a956359dac4d9cc2d3&ref_=as_li_ss_tl",
              coverClass: "cover-play"
            }
          ] },
          { id: "maternal-iii", name: "Maternal III", age: "faixa etária de 3 a 4 anos", books: [
            {
              id: "dez-pinguins-brincalhoes",
              title: "Dez Pinguins Brincalhões",
              author: "Emily Ford",
              publisher: "Ciranda Cultural",
              isbn: "9788538068402",
              coverUrl: "assets/images/capas/MIII1.jpeg",
              amazonUrl: "https://www.amazon.com.br/Dez-Pinguins-Brincalh%C3%B5es-Emily-Ford/dp/8538068407?dib=eyJ2IjoiMSJ9._HBSijfZ1i6yAANvq4flaA.7qu5wlkswmUXowqheORhRNMYwkJATCSDAClDy4Vh1k0&dib_tag=se&keywords=Dez+Pinguins+Brincalh%C3%B5es+9788538068402&qid=1796570812&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=e89d90a261e16a64266dcd9d0a0eb342&ref_=as_li_ss_tl",
              coverClass: "cover-penguins"
            },
            {
              id: "varal-das-vogais",
              title: "O Varal das Vogais",
              author: "Ieda Nilza da Silva",
              publisher: "Ciranda na Escola",
              isbn: "9786553845350",
              coverUrl: "assets/images/capas/MIII2.png",
              amazonUrl: "https://www.amazon.com.br/varal-vogais-Ieda-Nilza-Silva/dp/6553845352?dib=eyJ2IjoiMSJ9.gucKnOfh2jUipKJI6BWgLg.urW9zd9Nz-iUDNvWkIeqRAOVxmNIirz1yJyjVkJgp64&dib_tag=se&keywords=O+Varal+das+Vogais+9786553845350&qid=1796570889&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1&linkCode=ll2&tag=claudiaelias-20&linkId=00bda1ed2e98e205f5a9e2c882fb6fa9&ref_=as_li_ss_tl",
              coverClass: "cover-vowels"
            }
          ] },
          { id: "infantil-i", name: "Infantil I", age: "faixa etária de 4 a 5 anos", books: [
            {
              id: "lagarta-comilona",
              title: "A Lagarta Comilona",
              author: "Eric Carle",
              publisher: "Companhia das Letrinhas",
              isbn: "9786554850926",
              coverUrl: "assets/images/capas/II1.jpeg",
              amazonUrl: "https://www.amazon.com.br/lagarta-muito-comilona-Eric-Carle/dp/6554850929?dib=eyJ2IjoiMSJ9.RXnpamiGwbCgj7_HthV-r0liGy2w7X4OqmlZZci4g3zW43h8ejcavLpDikoujCz6o9aOrnro9b8COsVJKUSJzu4tPuN7t6O-vpah7sUN0xU.wEpcwXCuiJ1A9YaObd4t69e_xHD9o8qWMIVDzGol1g0&dib_tag=se&keywords=A+Lagarta+Comilona+9786554850926&qid=1796571096&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=ee046936ef315bad61beb8f8d6105406&ref_=as_li_ss_tl",
              coverClass: "cover-caterpillar"
            },
            {
              id: "menina-cabeca-quadrada",
              title: "A Menina da Cabeça Quadrada",
              author: "Emília Nuñez",
              publisher: "Tibi",
              isbn: "9788593083006",
              coverUrl: "assets/images/capas/II2.jpeg",
              amazonUrl: "https://www.amazon.com.br/Menina-Cabeca-Quadrada-Emilia-Nu%C3%B1ez/dp/8593083005?dib=eyJ2IjoiMSJ9.sHTQImMowS6qNROXDycjtA.qjxYhCB5JQHT_XOiq-x3fxUMuopilqFOypj6uSn5PVk&dib_tag=se&keywords=A+Menina+da+Cabe%C3%A7a+Quadrada+9788593083006&qid=1796571198&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=95bf2f0cc7bf62ff8566912d8144d3cc&ref_=as_li_ss_tl",
              coverClass: "cover-girl"
            }
          ] },
          { id: "infantil-ii", name: "Infantil II", age: "faixa etária de 5 a 6 anos", books: [
            {
              id: "letras-de-carvao",
              title: "Letras de Carvão",
              author: "Irene Velasco e Juan Palomino",
              publisher: "Pulo do Gato",
              isbn: "9788564974906",
              coverUrl: "assets/images/capas/III1.jpeg",
              amazonUrl: "https://www.amazon.com.br/Letras-carv%C3%A3o-Irene-Vasco/dp/8564974908?dib=eyJ2IjoiMSJ9.Toxbccpv9a5G3x9wYcC3vw.DrgTOuBPIfdTloJEz_w6zor7Kvc-Fq0pY9PN3n69SMI&dib_tag=se&keywords=Letras+de+Carv%C3%A3o+9788564974906&qid=1796571240&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=5d9596ebd518ed40a1e997795f505a10&ref_=as_li_ss_tl",
              coverClass: "cover-letters"
            },
            {
              id: "carta-do-gildo",
              title: "A Carta do Gildo",
              author: "Silvana Rando",
              publisher: "Brinque-Book",
              isbn: "9788574125701",
              coverUrl: "assets/images/capas/III2.jpeg",
              amazonUrl: "https://www.amazon.com.br/Carta-do-Gildo-Silvana-Rando/dp/8574125709?dib=eyJ2IjoiMSJ9.InJJ7IzHFn3RMdtvw7vifQ.CpmenoaYUChWKHLBR49Qbsov-Jg1vsq-o-q0T8P10PY&dib_tag=se&keywords=A+Carta+do+Gildo+9788574125701&qid=1796571326&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=dc87b361e60c70c4f7f3f0ff1376dba8&ref_=as_li_ss_tl",
              coverClass: "cover-letter"
            }
          ] }
        ]
      },
      {
        id: "fundamental-anos-iniciais",
        name: "Fundamental — Anos Iniciais",
        grades: [
          { id: "1-ano", name: "1º Ano", age: "Ensino Fundamental — Anos Iniciais", books: [
            { id: "menino-nao-sabia-ler", title: "O Menino que não sabia ler", author: "Mariana Caltabiano", publisher: "Matrix", isbn: "9786556162713", amazonUrl: "https://www.amazon.com.br/menino-que-n%C3%A3o-sabia-ler/dp/655616271X?dib=eyJ2IjoiMSJ9.7R6AZoe65aqyHyaXsrLGWQ.jap31Crx-1kx-HnQTouF_SHnke_7-hKotPQYT1UoH0w&dib_tag=se&keywords=O+Menino+que+n%C3%A3o+sabia+ler+9786556162713&qid=1796570493&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=6494a3e138eee32d5b0a50c727eba9c5&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AI11.jpeg", coverClass: "cover-fundamental" },
            { id: "dinheiro", title: "O Dinheiro", author: "Cristina Von", publisher: "Callis", isbn: "9788574164106", coverUrl: "assets/images/capas/AI12.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "2-ano", name: "2º Ano", age: "Ensino Fundamental — Anos Iniciais", books: [
            { id: "mundinho", title: "O Mundinho", author: "Ingrid Biesemeyer Bellinghausen", publisher: "DCL", isbn: "9788536824376", coverUrl: "assets/images/capas/AI21.jpeg", coverClass: "cover-fundamental" },
            { id: "carteiro-chegou", title: "O Carteiro Chegou", author: "Allan Ahlberg (ilustrações de Janet Ahlberg)", publisher: "Companhia das Letrinhas", isbn: "9788574062853", coverUrl: "assets/images/capas/AI22.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "3-ano", name: "3º Ano", age: "Ensino Fundamental — Anos Iniciais", books: [
            { id: "nó-na-cabeca", title: "Um Nó na Cabeça", author: "Rosa Amanda Strausz", publisher: "FTD", isbn: "9788532279934", coverUrl: "assets/images/capas/AI31.jpeg", coverClass: "cover-fundamental" },
            { id: "maluquinho-assombrado", title: "Maluquinho Assombrado", author: "Ziraldo", publisher: "Globinho", isbn: "9788525051448", coverUrl: "assets/images/capas/AI32.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "4-ano", name: "4º Ano", age: "Ensino Fundamental — Anos Iniciais", books: [
            { id: "como-mudar-o-mundo", title: "Como Mudar o Mundo?", author: "Stela Barbieri (ilustrações de Fernando Vilela)", publisher: "FTD", isbn: "9788596000086", coverUrl: "assets/images/capas/AI41.jpeg", coverClass: "cover-fundamental" },
            { id: "feiurinha", title: "O Fantástico Mistério de Feiurinha", author: "Pedro Bandeira", publisher: "Moderna", isbn: "9788516063177", coverUrl: "assets/images/capas/AI42.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "5-ano", name: "5º Ano", age: "Ensino Fundamental — Anos Iniciais", books: [
            { id: "viagens-gulliver", title: "Viagens de Gulliver", author: "Jonathan Swift (adaptação de Ronaldo Simões Coelho)", publisher: "FTD", isbn: "9788596004213", coverUrl: "assets/images/capas/AI51.jpeg", coverClass: "cover-fundamental" },
            { id: "pequeno-principe", title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", publisher: "HarperCollins", isbn: "9788595081512", coverUrl: "assets/images/capas/AI52.jpeg", coverClass: "cover-fundamental" }
          ] }
        ]
      },
      {
        id: "fundamental-anos-finais",
        name: "Fundamental — Anos Finais",
        grades: [
          { id: "6-ano", name: "6º Ano", age: "Ensino Fundamental — Anos Finais", books: [
            { id: "magico-de-oz", title: "O Mágico de Oz", author: "L. Frank Baum", publisher: "Editora Autêntica", isbn: "9788551301777", coverUrl: "assets/images/capas/AF61.jpeg", coverClass: "cover-fundamental" },
            { id: "estrelas-tortas", title: "Estrelas Tortas", author: "Walcyr Carrasco", publisher: "Editora Moderna", isbn: "9788516103613", coverUrl: "assets/images/capas/AF62.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "7-ano", name: "7º Ano", age: "Ensino Fundamental — Anos Finais", books: [
            { id: "pe-de-laranja", title: "Meu Pé de Laranja Lima", author: "José Mauro de Vasconcelos", publisher: "Editora Melhoramentos", isbn: "9788506086896", amazonUrl: "https://www.amazon.com.br/Meu-P%C3%A9-Laranja-Lima/dp/8506086892?_encoding=UTF8&dib_tag=se&dib=eyJ2IjoiMSJ9.Vz_D8nnNICWd1FH7dXFNQNDHBaAy0NpNwi-izItXJaWIWhXvkH2TCN-9po_Y-bQePSWE5s-rZT0u7u1JbruW4Q.e0AOs5pKZ07spkp1LlqQk9-EOgQDJ0ZwqPDshjDI31I&qid=1796572605&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=fc6dabcb51ca5ba19d19fff1940d592a&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF71.jpeg", coverClass: "cover-fundamental" },
            { id: "fazendo-meu-filme", title: "Fazendo Meu Filme 1: A Estreia de Fani", author: "Paula Pimenta", publisher: "Editora Gutenberg", isbn: "9788582356098", amazonUrl: "https://www.amazon.com.br/Fazendo-meu-filme-estreia-Fani/dp/8582356099?dib=eyJ2IjoiMSJ9.BsEjV1mrrl87_6EkATuxZo0ikNzURLsvwgHMxPA8LbjGjHj071QN20LucGBJIEps.Kb1sz5S7ZpodViV9PzWqPDX_flWzyGmm2FlUkCOuKV4&dib_tag=se&keywords=Fazendo+Meu+Filme+1%3A+A+Estreia+de+Fani+9788582356098&qid=1796572721&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=191d8105ea590c8b70549c6e8027a4ff&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF72.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "8-ano", name: "8º Ano", age: "Ensino Fundamental — Anos Finais", books: [
            { id: "ilha-tesouro", title: "A Ilha do Tesouro", author: "Robert Louis Stevenson", publisher: "L&PM Editores", isbn: "9788525411327", amazonUrl: "https://www.amazon.com.br/Ilha-Tesouro-Robert-Louis-Stevenson/dp/8525411329?dib=eyJ2IjoiMSJ9.RoPTWYF5FzuF9t7HQnXreTvza4PsxsX__Gel8vGlUCPnLHSBUUfmCzIJWwGiHTQXdmPvgKwDyXHaKXIoaF3pt4ufyc6Gm3LUkvIcP2e0GSvZZ0eR9qKLKM7QmjDI02nEK7ECK0cUFR5GyMt_-Qlhr_idR8JdZxfSjObME9hfEg7Np9EIgAlcxDEtoAb2awJeBUQf4rQ7yZIdSvO_8wqKIQ.Pswj3_XHvPsIX1-vunpF6GtbbqTid1-ciE65yuU9a2I&dib_tag=se&keywords=A+Ilha+do+Tesouro+9788525411327&qid=1796572405&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=0c7b4a66d1f9a69865a20cb18595e3ab&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF81.jpeg", coverClass: "cover-fundamental" },
            { id: "mala-hana", title: "A Mala de Hana: Uma História Real", author: "Karen Levine", publisher: "Editora Melhoramentos", isbn: "9788506055656", amazonUrl: "https://www.amazon.com.br/Mala-Hana-Uma-Hist%C3%B3ria-Real/dp/8506055652?dib=eyJ2IjoiMSJ9.7g0aF_1It07V5Muak7HjQg.nQOmbe7bhX6d-DqxZdtvKVIMF7lBFj9lkaFD3_4UzXI&dib_tag=se&keywords=A+Mala+de+Hana%3A+Uma+Hist%C3%B3ria+Real+9788506055656&qid=1796572449&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=e91f9a9d53933bed353678c50744c795&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF82.jpeg", coverClass: "cover-fundamental" },
            { id: "mundo-sofia", title: "O Mundo de Sofia", author: "Jostein Gaarder", publisher: "Seguinte", isbn: "978835921892", amazonUrl: "https://www.amazon.com.br/mundo-Sofia-Jostein-Gaarder/dp/8535921893?dib=eyJ2IjoiMSJ9.HyuXhSPq5VEC3Ge_a9WV635Jmt8B05fTsFf3qG8p5YXGjHj071QN20LucGBJIEps.Q7logoVkbH7pZRaEn0jjss0f4Gy7F6thvfVPd8JDN4o&dib_tag=se&keywords=O+Mundo+de+Sofia+978835921892&qid=1796572509&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=95e0ccb72eb982c6d5ea20b3a8fcc203&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF83.jpeg", coverClass: "cover-fundamental" }
          ] },
          { id: "9-ano", name: "9º Ano", age: "Ensino Fundamental — Anos Finais", books: [
            { id: "diario-anne", title: "O Diário de Anne Frank em Quadrinhos", author: "Ari Folman e David Polonsky", publisher: "Editora Record", isbn: "9788501109675", amazonUrl: "https://www.amazon.com.br/Di%C3%A1rio-Anne-Frank-Quadrinhos/dp/8501109673?dib=eyJ2IjoiMSJ9.cuiaPAqUXwNCr9Itjjuniw.lOVwRfUPJVdnqa8_CMZIiM_U5XQRfusvnAXbX-1FAP4&dib_tag=se&keywords=O+Di%C3%A1rio+de+Anne+Frank+em+Quadrinhos+9788501109675&qid=1796572085&sr=8-2&linkCode=ll2&tag=claudiaelias-20&linkId=ece39d247a297039211fc8b56f78ca65&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF91.jpeg", coverClass: "cover-fundamental" },
            { id: "anna-planeta", title: "Anna e o Planeta", author: "Jostein Gaarder", publisher: "Editora Seguinte / Companhia das Letras", isbn: "9788555340253", amazonUrl: "https://www.amazon.com.br/Anna-planeta-Jostein-Gaarder/dp/855534025X?dib=eyJ2IjoiMSJ9.2sGuj9Oo2OaXohgP6wIcyggefwws6D7H9u0xXipaLGzGjHj071QN20LucGBJIEps.r-38UAvxkHn1S52G3lnw0GkN7PWbhHcDVtG6kPaHCHc&dib_tag=se&keywords=Anna+e+o+Planeta+9788555340253&qid=1796572170&sr=8-1&linkCode=ll2&tag=claudiaelias-20&linkId=6e8614971ce53df704b75516815f6e42&ref_=as_li_ss_tl", coverUrl: "assets/images/capas/AF92.jpeg", coverClass: "cover-fundamental" }
          ] }
        ]
      }
    ];

    const levelButtons = document.querySelector("#level-buttons");
    const gradeButtons = document.querySelector("#grade-buttons");
    const gradeLabel = document.querySelector("#grade-label");

    const storageKey = "listai-literatura-links-v1";
    const bookList = document.querySelector("#book-list");
    const modal = document.querySelector("#link-modal");
    const form = document.querySelector("#link-form");
    const urlInput = document.querySelector("#amazon-url");
    let links = readSavedLinks();
    let activeBookId = null;
    let toastTimer;

    function readSavedLinks() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
      } catch {
        return {};
      }
    }

    function isAmazonUrl(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" &&
          ["amazon.com.br", "www.amazon.com.br", "amzn.to"].includes(url.hostname);
      } catch {
        return false;
      }
    }

    function openModal(book) {
      activeBookId = book.id;
      document.querySelector("#modal-book-title").textContent = `${book.title} · ${book.author}`;
      document.querySelector("#modal-error").textContent = "";
      urlInput.value = links[book.id] || "";
      modal.classList.add("open");
      urlInput.focus();
    }

    function renderBooks() {
      bookList.replaceChildren();
      const level = catalog.find(item => item.id === activeLevelId);
      const grade = level?.grades.find(item => item.id === activeGradeId);
      if (!grade) return;

      gradeLabel.innerHTML = `<span aria-hidden="true">✦</span> ${grade.name} · ${grade.age}`;
      if (grade.books.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-books";
        empty.textContent = `Nenhum livro cadastrado para ${grade.name} ainda.`;
        bookList.append(empty);
        return;
      }

      grade.books.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";

        const cover = document.createElement("div");
        cover.className = `book-cover ${book.coverClass}${book.coverUrl ? " has-image" : ""}`;

        if (book.coverUrl) {
          const image = document.createElement("img");
          image.className = "cover-image";
          image.src = book.coverUrl;
          image.alt = `Capa do livro ${book.title}`;
          image.loading = "lazy";
          cover.append(image);
        } else {
          cover.setAttribute("aria-label", `Capa tipográfica de ${book.title}`);
          const coverLabel = document.createElement("span");
          coverLabel.className = "cover-label";
          coverLabel.textContent = "Leitura indicada";
          const coverTitle = document.createElement("span");
          coverTitle.className = "cover-title";
          coverTitle.textContent = book.title;
          const coverAuthor = document.createElement("span");
          coverAuthor.className = "cover-author";
          coverAuthor.textContent = book.author;
          cover.append(coverLabel, coverTitle, coverAuthor);
        }

        const info = document.createElement("div");
        info.className = "book-info";
        const tag = document.createElement("span");
        tag.className = "book-tag";
        tag.textContent = grade.name;
        const title = document.createElement("h3");
        title.textContent = book.title;
        const author = document.createElement("p");
        author.className = "book-author";
        author.textContent = `Por ${book.author}`;
        const meta = document.createElement("p");
        meta.className = "book-meta";
        const publisher = document.createElement("span");
        publisher.innerHTML = "<strong>Editora:</strong> ";
        publisher.append(document.createTextNode(book.publisher));
        const isbn = document.createElement("span");
        isbn.innerHTML = "<strong>ISBN:</strong> ";
        isbn.append(document.createTextNode(book.isbn));
        meta.append(publisher, isbn);

        const actions = document.createElement("div");
        actions.className = "book-actions";
        const hasAffiliateLink = isAmazonUrl(links[book.id] || "") || Boolean(book.amazonUrl);
        const amazonLink = document.createElement("a");
        amazonLink.className = "buy-link";
        amazonLink.href = book.amazonUrl
          || (hasAffiliateLink ? links[book.id] : `https://www.amazon.com.br/s?k=${encodeURIComponent(`${book.title} ${book.isbn}`)}`);
        amazonLink.target = "_blank";
        amazonLink.rel = hasAffiliateLink ? "sponsored nofollow noopener" : "noopener noreferrer";
        amazonLink.textContent = "Ver na Amazon ↗";
        amazonLink.setAttribute("aria-label", `Ver ${book.title} na Amazon, abre em nova aba`);
        actions.append(amazonLink);


        info.append(tag, title, author, meta, actions);
        card.append(cover, info);
        bookList.append(card);
      });
    }

    function closeModal() {
      modal.classList.remove("open");
      activeBookId = null;
    }

    function showToast(message) {
      const toast = document.querySelector("#toast");
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    form.addEventListener("submit", event => {
      event.preventDefault();
      const value = urlInput.value.trim();
      if (!isAmazonUrl(value)) {
        document.querySelector("#modal-error").textContent = "Informe um link HTTPS válido da Amazon Brasil (amazon.com.br ou amzn.to).";
        return;
      }

      const previous = links[activeBookId];
      links[activeBookId] = value;
      try {
        localStorage.setItem(storageKey, JSON.stringify(links));
      } catch {
        if (previous) links[activeBookId] = previous;
        else delete links[activeBookId];
        showToast("Não foi possível salvar neste navegador.");
        return;
      }

      closeModal();
      renderBooks();
      showToast("Link associado salvo neste navegador.");
    });

    document.querySelector("#close-modal").addEventListener("click", closeModal);
    document.querySelector("#cancel-modal").addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    let activeLevelId = catalog[0].id;
    let activeGradeId = catalog[0].grades[0].id;

    function setPressed(buttonContainer, activeId) {
      buttonContainer.querySelectorAll("button").forEach(button => {
        button.classList.toggle("active", button.dataset.id === activeId);
        button.setAttribute("aria-pressed", String(button.dataset.id === activeId));
      });
    }

    function populateLevels() {
      levelButtons.replaceChildren();
      catalog.forEach(level => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.dataset.id = level.id;
        button.textContent = level.name;
        button.addEventListener("click", () => {
          activeLevelId = level.id;
          activeGradeId = level.grades[0].id;
          setPressed(levelButtons, activeLevelId);
          populateGrades();
        });
        levelButtons.append(button);
      });
      setPressed(levelButtons, activeLevelId);
    }

    function populateGrades() {
      const level = catalog.find(item => item.id === activeLevelId);
      gradeButtons.replaceChildren();
      level.grades.forEach(grade => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button grade-button";
        button.dataset.id = grade.id;
        button.textContent = grade.name;
        button.addEventListener("click", () => {
          activeGradeId = grade.id;
          setPressed(gradeButtons, activeGradeId);
          renderBooks();
        });
        gradeButtons.append(button);
      });
      setPressed(gradeButtons, activeGradeId);
      renderBooks();
    }

    populateLevels();
    populateGrades();
  