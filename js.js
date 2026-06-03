  const sidemain = document.getElementById('sidebarmain');
        const hamburgerbtn = document.getElementById('hamburger');
        const goToTopBtn = document.getElementById('goToTopBtn');
        const tabButtons = document.querySelectorAll(".pricing-btn");
        const tabContents = document.querySelectorAll(".pricing-cards-container");
        const faqPara = document.querySelectorAll(".faq-p")
        const expandIcon = document.querySelectorAll(".expand-icon")
        const questionContainer = document.querySelectorAll(".ques")

        expandIcon.forEach((icon) => {
            icon.addEventListener('click', () => {
                // console.log(icon.parentElement.parentElement)

                const parentElem = icon.parentElement.parentElement;
                parentElem.classList.toggle('active')
            })
        })



        const removeActiveClassBtn = () => {
            tabButtons.forEach((tabBtn) => {
                tabBtn.classList.remove("active")
            })
        }

        tabButtons.forEach((tab) => {
            tab.addEventListener("click", () => {
                removeActiveClassBtn();
                const targetTab = tab.getAttribute("data-tab");
                tab.classList.add("active")
                tabContents.forEach((tabContent) => {
                    const targetContent = tabContent.getAttribute("data-tab")
                    if (targetTab === targetContent) {
                        tabContent.classList.add("active")
                    }
                    else {
                        tabContent.classList.remove("active")
                    }
                })

            });
        });

        hamburgerbtn.addEventListener('click', () => {
            sidemain.classList.toggle('navslide');
        })
        const closeNav = document.getElementById('closenav')
        closeNav.addEventListener('click', () => {
            sidemain.classList.toggle('navslide');
        })

        goToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        })
