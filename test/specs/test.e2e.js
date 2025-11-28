import{ $, expect }  from '@wdio/globals';


describe('Webdribario main page', () => {
    xit('should have corect title', async () => {
        await browser.url( `https://webdriver.io`)
        const title =await browser.getTitle()
        console.log(title);

        await expect(browser).toHaveTitle('Next-gen browser and mobile automation test framework for Node.js')
    });
    xit('should swow  addValue comand', async () => {
        await browser.url( `https://the-internet.herokuapp.com/login`);
        let input =await $(`#username`)
        await input .addValue(`hello`)
        await browser.pause(2000)

        await input .addValue(`123`)
        await browser.pause(2000)


        await expect(input).toHaveValue(`hello123`)
    });
    xit('should swow  addValue comand', async () => {
        await browser.url( `https://the-internet.herokuapp.com/login`);
        let input =await $(`#username`)
        await input .setValue(`world`)
        await input .setValue(`hello`)
        await browser.pause(2000)

        await input .setValue(`hello`)

        console.log(await input.getValue())
        await expect(input).toHaveValue(`world`)
    });
    xit('should swow  addValue comand', async () => {
        await browser.url( `https://the-internet.herokuapp.com/login`);
        let loginButton  =await $(`.radius`)
        await browser.pause(2000)
        await loginButton.click()
        await browser.pause(2000)

        let inputUsername=await $("#username")
        await inputUsername.addValue("tomsmith")
        await browser.pause(2000)

        let inputPassword=await $("#password")
        await inputPassword.addValue("SuperSecretPassword!")
        await browser.pause(2000)

        await loginButton.click()
        await browser.pause(2000)
    });
    xit (   "should show getattribute command" ,async () =>{
        await browser.url(`https://dou.ua/search`)
        let inputSearch=await $ (`#gsc-i-id1`)
        let attr=await inputSearch.getAttribute("aria-label")
        console.log("Placeholder attribute is:"+attr)//outputs:шукати

        await inputSearch.setValue("Cat")
        attr=await inputSearch.getValue()
        await browser.pause(2000)
        console.log("Value attribute is:"+attr)//outputs:Cat

    });
    xit (   "should show getLocation  command" ,async () =>{
        await browser.url(`https://dou.ua`)
        let inputSearch=await $ (`#txtGlobalSearch`)
        let location =await inputSearch.getLocation()
        console.log("Location is:"+location)//outputs:x,y

        let xLocation = await inputSearch .getLocation("x")
        console.log("Location by x is:"+xLocation)//outputs:x

    });
    xit("should show gettext command",async ()=>{
        await browser .url(`https://webdriver.io`);

        let subtitle =await $(`.hero__subtitle`)
        console.log("Subtitle text is: " + await  subtitle.getText())//outputs:Next -gen browser...

    })  ;
    it("should show if an elementis clickable",async ()=>{
        await browser .url(`https://webdriver.io`);

        const blogButton=await $(`.button[href="/docs/gettingstarted"]`)
        let clickable=await blogButton.isClickable()
        console.log("Is clickable:"+ clickable)//output:true

    }) ;
    it("should show if an element is displaed",async ()=>{
        await browser .url(`https://webdriver.io`);

        const blogButton=await $(`.button[href="/docs/gettingstarted"]`)
        let displaed =await blogButton.isDisplayed()
        console.log("Is clickable:"+ displaed)//output:true

    }) ;
    xit("should show if an element is visible", async () => {
        await browser.url(`https://webdriver.io`);

        const blogButton = await $(`.button[href="/docs/gettingstarted"]`);
        let displayed = await blogButton.isDisplayed();
        console.log("Is blog button displayed: " + displayed);//output:true

        const footer = await $(`.footer__link-item[href="/docs/gettingstarted"]`);
        let footerDisplayed = await footer.isDisplayed();
        console.log("Is footer displayed: " + footerDisplayed);//output:false

    });
    xit("should show if an element is enabled", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedButton = await $(`.button[href="/docs/gettingstarted"]`);
        let isEnabled = await getStartedButton.isEnabled()
        console.log("Is get started button enabled: " + isEnabled)//output:true


    });
    xit("should show if an element is focused", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedButton = await $(`.button[href="/docs/gettingstarted"]`);
        let isFocused = await getStartedButton.isFocused()
        console.log("Is get started button focused before click: " + isFocused)//output:false

        await browser.pause((2000))
        await getStartedButton.click()
        isFocused = await getStartedButton.isFocused(); // НОВАЯ проверка!
        console.log("Is get started button focused after click"+isFocused)//outputs:true
        await browser.pause(2000)
    });
    xit("should show movement to element action", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedLink = await $(`.button[href="/docs/gettingstarted"]`);
        await browser.pause((2000))

        await getStartedLink.scrollIntoView()
        await browser.pause(2000)
    });
    xit("should show save screenshot command", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedLink = await $(`.button[href="/docs/gettingstarted"]`);
        await browser.pause((2000))

        await getStartedLink.scrollIntoView()
        await browser.pause(2000)
        await getStartedLink.saveScreenshot(`linkScreenshot.png`)
    });
    xit("should switch to another window", async () => {
        await browser.url(`https://webdriver.io`);


        await browser.newWindow(`https://google.com`)
        await browser.pause(2000)

        await browser.switchWindow(`https://webdriver.io`)
        await browser.pause((2000))

    });
    xit("should show waitUntil command", async () => {
        await browser.url(`https://webdriver.io`);
        await browser.waitUntil(async()=>{
            return await  $(`.button[href="/docs/gettingstarted"]`).isDisplayed()
            },5000,"Button os not displaed")
    });
    xit("should show waitUntil command", async () => {
        await browser.url(`https://webdriver.io`);
        const outerHTML = await $(`.dropdown_menu`).getHTML()
        console.log("outerHTML:" + outerHTML)

        const innerHTML = await $(`.dropdown_menu`).getHTML(false)
        console.log("innerHTML" + innerHTML)


    })

        xit("should navigate to getHTML method and verify header", async () => {

            // 1. Открыть сайт
            await browser.url("https://webdriver.io");

            // 2. Кликнуть на API в верхнем меню
            const apiMenu = await $('a.navbar__item[href="/docs/api"]');
            await apiMenu.click();

            // Убедиться что открылась страница API
            await expect(browser).toHaveUrlContaining("/docs/api");

            // 3. Найти и кликнуть кнопку "Protocol Commands → Next"
            const nextProtocolLink = await $('a.pagination-nav__link.pagination-nav__link--next');
            await nextProtocolLink.scrollIntoView();
            await nextProtocolLink.click();

            // Убедиться переход на /docs/api/protocols
            await expect(browser).toHaveUrlContaining("/docs/api/protocols");

            // 4. Найти метод getHTML в списке команд и кликнуть
            const getHTMLLink = await $('a[href="/docs/api/protocols/getHTML"]');
            await getHTMLLink.scrollIntoView();
            await getHTMLLink.click();

            // 5. Проверить заголовок "WebDriver Protocol"
            const header = await $('h1');
            await header.waitForDisplayed({ timeout: 5000 });

            await expect(header).toHaveTextContaining("WebDriver Protocol");
        });



});