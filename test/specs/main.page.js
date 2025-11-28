class LoginPage{

    get username() {return $(`#username`)}
    get password() {return $(`#password`)}
    get loginButton() {return $(`.radius`)}

    async setUsernameInput(value){
        await this.username.addvalue(value)
    }
    async setPasswordInput(value){
        await this.password.addvalue(value)
    }
    async clickOnLoginBtn(value){
        await this.loginButton.click(value)
    }
}
export default new LoginPage();