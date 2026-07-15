document.addEventListener("DOMContentLoaded", function () {
  //For Search=======================================//1
  document.addEventListener("click", function (event) {
    if (event.target.closest(".nav-search")) {
      document.querySelector(".search-bar").classList.add("search-bar-active");

      setTimeout(function () {
        document.querySelector(".search-input input").focus();
        document
          .querySelector("#popular")
          .scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (event.target.closest(".search-cancel")) {
      document
        .querySelector(".search-bar")
        .classList.remove("search-bar-active");
    }
  });
  // Product Search===========================================//2
  const searchForm = document.querySelector(".search-input");
  const searchInput = document.querySelector(".search-input input");

  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const searchValue = this.value.toLowerCase().trim();
      const products = document.querySelectorAll(".product-box");

      products.forEach(function (product) {
        const titleElement = product.querySelector(".product-text-title");

        if (!titleElement) return;

        const productTitle = titleElement.innerText.toLowerCase();

        if (productTitle.includes(searchValue)) {
          product.style.display = "";
        } else {
          product.style.display = "none";
        }
      });
    });
  }
  // Category Products
  const categoryProducts = {
    vase: {
      title: "Flowers In Vase",
      products: [
        {
          name: "Jasmin Vase",
          price: "25",
          oldPrice: "",
          image: "images/jsnm2.jpeg",
          label: "New",
        },
        {
          name: "Tulip Vase",
          price: "25",
          oldPrice: "",
          image: "images/tlp.jpeg",
          label: "",
        },
        {
          name: "Rose Vase",
          price: "25",
          oldPrice: "",
          image: "images/rose vase.jpg",
          label: "",
        },
        {
          name: "Lily Vase",
          price: "20",
          oldPrice: "40",
          image: "images/lily2.jpeg",
          label: "New",
        },
      ],
    },

    gifts: {
      title: "Gifts",
      products: [
        {
          name: "Gift Box",
          price: "80",
          oldPrice: "",
          image: "images/gftbx.jpeg",
          label: "",
        },
        {
          name: "Gift Box",
          price: "80",
          oldPrice: "",
          image: "images/gftbx2.jpeg",
          label: "",
        },
        {
          name: "Candle",
          price: "20",
          oldPrice: "40",
          image: "images/cndl.jpg",
          label: "",
        },
        {
          name: "Flower Bouquet",
          price: "20",
          oldPrice: "",
          image: "images/flwr.jpeg",
          label: "",
        },
      ],
    },

    perfumes: {
      title: "Perfumes",
      products: [
        {
          name: "Rose Perfume",
          price: "60",
          oldPrice: "90",
          image: "images/perf2.png",
          label: "",
        },
        {
          name: "Miss-Dior Perfume",
          price: "80",
          oldPrice: "100",
          image: "images/Miss Dior.jpg",
          label: "New",
        },
        {
          name: "Luxury Perfume",
          price: "75",
          oldPrice: "",
          image: "images/product.png",
          label: "",
        },
        {
          name: "Flower Perfume",
          price: "20",
          oldPrice: "",
          image: "images/product3.png",
          label: "",
        },
        {
          name: "Perfume",
          price: "100",
          oldPrice: "",
          image: "images/product6.png",
          label: "",
        },
        {
          name: "Perfume",
          price: "100",
          oldPrice: "",
          image: "images/product5.png",
          label: "",
        },
      ],
    },

    jewelry: {
      title: "Jewelry",
      products: [
        {
          name: "Braclete",
          price: "20",
          oldPrice: "",
          image: "images/brclt.jpeg",
          label: "",
        },
        {
          name: "Golden Ring",
          price: "20",
          oldPrice: "",
          image: "images/rng.jpeg",
          label: "",
        },
        {
          name: "Emerald Nickles",
          price: "10",
          oldPrice: "25",
          image: "images/j1 (2).jpeg",
          label: "",
        },
        {
          name: "Earrings",
          price: "10",
          oldPrice: "20",
          image: "images/ergns.jpeg",
          label: "New",
        },
      ],
    },

    chocolates: {
      title: "Chocolate",
      products: [
        {
          name: "Chocolate",
          price: "70",
          oldPrice: "",
          image: "images/chclt.jpg",
          label: "",
        },
        {
          name: "Chocolate",
          price: "70",
          oldPrice: "",
          image: "images/ch2.png",
          label: "",
        },
        {
          name: "Chocolate",
          price: "50",
          oldPrice: "70",
          image: "images/ch3.png",
          label: "",
        },
        {
          name: "Chocolate",
          price: "70",
          oldPrice: "",
          image: "images/chocolate.png",
          label: "",
        },
        {
          name: "Chocolate",
          price: "70",
          oldPrice: "",
          image: "images/ch5.png",
          label: "",
        },
        {
          name: "Chocolate",
          price: "70",
          oldPrice: "",
          image: "images/ch6.png",
          label: "",
        },
      ],
    },

    watches: {
      title: "Watches",
      products: [
        {
          name: "Watch",
          price: "90",
          oldPrice: "",
          image: "images/wtch2.jpeg",
          label: "",
        },
        {
          name: "Watch",
          price: "90",
          oldPrice: "",
          image: "images/w (1).png",
          label: "",
        },
        {
          name: "Watch",
          price: "75",
          oldPrice: "90",
          image: "images/w (2).png",
          label: "",
        },
        {
          name: "Watch",
          price: "20",
          oldPrice: "",
          image: "images/w (3).png",
          label: "",
        },
        {
          name: "Watch",
          price: "90",
          oldPrice: "",
          image: "images/w (4).png",
          label: "",
        },
        {
          name: "Watch",
          price: "90",
          oldPrice: "",
          image: "images/w (5).png",
          label: "",
        },
      ],
    },
  };

  const categoryBoxes = document.querySelectorAll(".category-box");
  const popularTitle = document.getElementById("popular-title");
  const popularContainer = document.querySelector(".popular-product-container");

  categoryBoxes.forEach(function (categoryBox) {
    categoryBox.addEventListener("click", function (event) {
      event.preventDefault();

      const categoryName = this.dataset.category;
      const selectedCategory = categoryProducts[categoryName];

      if (!selectedCategory || !popularContainer || !popularTitle) return;

      popularTitle.innerText = selectedCategory.title;
      popularContainer.innerHTML = "";

      selectedCategory.products.forEach(function (product) {
        popularContainer.innerHTML += `
        <div class="product-box">
          <a href="#" class="product-box-img">
            <img src="${product.image}" alt="${product.name}">
            ${product.label ? `<span>${product.label}</span>` : ""}
          </a>

          <div class="product-box-text">
            <a href="#" class="product-text-title">${product.name}</a>
            <span>
              ${product.price}$ 
              ${product.oldPrice ? `<del>${product.oldPrice}$</del>` : ""}
            </span>

            <a href="#" class="product-cart-btn">
              Add To Cart
              <i class="fa-solid fa-bag-shopping my-cart"></i>
            </a>
          </div>
        </div>
      `;
      });

      categoryBoxes.forEach(function (box) {
        box.classList.remove("active-category");
      });

      this.classList.add("active-category");

      document.querySelector("#popular").scrollIntoView({
        behavior: "smooth",
      });
    });
  });
  // Grid / List View Toggle
  const gridViewBtn = document.getElementById("grid-view-btn");
  const listViewBtn = document.getElementById("list-view-btn");
  const productsContainer = document.querySelector(".popular-product-container");

  if (gridViewBtn && listViewBtn && productsContainer) {
    gridViewBtn.addEventListener("click", function () {
      productsContainer.classList.remove("list-view");

      gridViewBtn.classList.add("active-view");
      listViewBtn.classList.remove("active-view");
    });

    listViewBtn.addEventListener("click", function () {
      productsContainer.classList.add("list-view");

      listViewBtn.classList.add("active-view");
      gridViewBtn.classList.remove("active-view");
    });
  }
  //For Login SignUp===========================================//3
  document.addEventListener("click", function (event) {
    //check if clicked element has the class 'nav-user' or 'already-account'
    if (event.target.closest(".nav-user, .already-account")) {
      const forElement = document.querySelector(".form");
      forElement.classList.add("login-active");
      forElement.classList.remove("sign-up-active");
    }

    //check if clicked element has the class 'sign-up-btns'============//4
    if (event.target.closest(".sign-up-btn")) {
      const forElement = document.querySelector(".form");
      forElement.classList.remove("login-active");
      forElement.classList.add("sign-up-active");
    }

    //check if clicked element has the class 'form-cancel'=======//5
    if (event.target.closest(".form-cancel")) {
      const forElement = document.querySelector(".form");
      forElement.classList.remove("login-active");
      forElement.classList.remove("sign-up-active");
    }
  });

  // For fix header============================================//6
  const header = document.querySelector("header");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;

    //check if at the top==================================//7

    if (currentScrollY === 0) {
      header.classList.remove("header-fix");
    } else if (currentScrollY < lastScrollY) {
      header.classList.add("header-fix");
    } else {
      header.classList.remove("header-fix");
    }
    lastScrollY = currentScrollY;
  });

  // Cart Functions**********************************************//

  // Add To Cart============================================//8
  document.addEventListener("click", function (event) {
    if (event.target.closest(".product-cart-btn")) {
      event.preventDefault();

      const productBox = event.target.closest(".product-box");
      const title = productBox.querySelector(".product-text-title").innerText;
      const price = productBox
        .querySelector(".product-box-text span")
        .innerText.split("$")[0];
      const image = productBox.querySelector(".product-box-img img").src;

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingProductIndex = cart.findIndex(function (item) {
        return item.title === title;
      });

      if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += 1;
      } else {
        cart.push({
          title: title,
          price: price,
          image: image,
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();

      if (document.getElementById("cart-display")) {
        loadCart();
      }
    }
  });

  //
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCountElement = document.querySelector(".nav-cart span");
    if (cartCountElement) {
      //
      const totalItems = cart.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0,
      );
      cartCountElement.innerText = totalItems;
    }
  }

  // Displaying items in the cart=====================//9
  window.loadCart = function () {
    const display = document.getElementById("cart-display");
    const totalText = document.getElementById("total-price");

    if (!display) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    display.innerHTML = "";

    if (cart.length === 0) {
      display.innerHTML =
        '<tr><td colspan="5" style="text-align:center; padding:50px;">Your cart is empty!</td></tr>';
      totalText.innerText = "0";
      return;
    }
    // Quantity (increament and Decreamnet)==========================//10
    cart.forEach((item, index) => {
      const quantity = item.quantity || 1;
      total += parseFloat(item.price) * quantity;

      display.innerHTML += `
                <tr>
                    <td><img src="${item.image}" style="width:60px; border-radius:5px;"></td>
                    <td>${item.title}</td>
                    <td>${item.price}$</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <button onclick="changeQuantity(${index}, -1)" style="cursor:pointer; width:25px; height:25px; border:1px solid #ddd;">-</button>
                            <span style="font-weight:bold;">${quantity}</span>
                            <button onclick="changeQuantity(${index}, 1)" style="cursor:pointer; width:25px; height:25px; border:1px solid #ddd;">+</button>
                        </div>
                    </td>
                    <td><span class="remove-btn" onclick="removeItem(${index})" style="color:red; cursor:pointer; font-weight:bold;">Remove</span></td>
                </tr>`;
    });
    totalText.innerText = total.toFixed(2);
  };

  window.changeQuantity = function (index, delta) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity = (cart[index].quantity || 1) + delta;

    if (cart[index].quantity < 1) {
      removeItem(index);
    } else {
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCart();
      updateCartCount();
    }
  };

  // Removing one Item====================================//11
  window.removeItem = function (index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
  };

  // Empty Cart======================================//12
  window.resetCart = function () {
    localStorage.removeItem("cart");
    loadCart();
    updateCartCount();
  };

  // Order Summary Modal============//
  const orderModal = document.getElementById("order-modal");
  const orderSummaryItems = document.getElementById("order-summary-items");
  const orderSummaryTotal = document.getElementById("order-summary-total");
  const closeOrderModal = document.getElementById("close-order-modal");
  const cancelOrderBtn = document.getElementById("cancel-order-btn");
  const confirmOrderBtn = document.getElementById("confirm-order-btn");

  // Open order summary before checkout=======================================//13
  document.addEventListener("click", function (event) {
    if (event.target.closest(".checkout-btn")) {
      event.preventDefault();

      if (!orderModal || !orderSummaryItems || !orderSummaryTotal) return;

      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      let total = 0;
      orderSummaryItems.innerHTML = "";

      cart.forEach(function (item) {
        const quantity = item.quantity || 1;
        const price = parseFloat(item.price);
        const subtotal = price * quantity;

        total += subtotal;

        orderSummaryItems.innerHTML += `
                <div class="order-summary-item">
                    <img src="${item.image}" alt="${item.title}">
                    
                    <div class="order-summary-info">
                        <h4>${item.title}</h4>
                        <p>Price: ${price}$ × Quantity: ${quantity}</p>
                    </div>

                    <div class="order-summary-price">
                        ${subtotal.toFixed(2)}$
                    </div>
                </div>
            `;
      });

      orderSummaryTotal.innerText = total.toFixed(2);
      orderModal.classList.add("order-modal-active");
    }
  });

  // Close modal ========================================================//14
  function closeModal() {
    orderModal.classList.remove("order-modal-active");
  }

  if (closeOrderModal) {
    closeOrderModal.addEventListener("click", closeModal);
  }

  if (cancelOrderBtn) {
    cancelOrderBtn.addEventListener("click", closeModal);
  }

  // Confirm order=====================================//15
  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener("click", function () {
      alert("Order confirmed successfully!");

      localStorage.removeItem("cart");
      closeModal();
      loadCart();
      updateCartCount();
    });
  }

  // Close modal when clicking outside the box===========================//16
  if (orderModal) {
    orderModal.addEventListener("click", function (event) {
      if (event.target === orderModal) {
        closeModal();
      }
    });
  }
  updateCartCount();
  loadCart();
});
