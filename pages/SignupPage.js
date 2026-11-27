const hasOwn = (object, property) =>
  Object.prototype.hasOwnProperty.call(object, property);

class SignupPage {
  constructor(page) {
    this.page = page;

    this.mrRadio = page.locator('#id_gender1');
    this.mrsRadio = page.locator('#id_gender2');

    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.password = page.locator('[data-qa="password"]');

    this.day = page.locator('[data-qa="days"]');
    this.month = page.locator('[data-qa="months"]');
    this.year = page.locator('[data-qa="years"]');

    this.newsletter = page.locator('#newsletter');
    this.specialOffers = page.locator('#optin');

    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');

    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');

    this.createAccountButton = page.locator('[data-qa="create-account"]');
  }

  async selectTitle(title) {
    if (title === 'Mr') {
      await this.mrRadio.check();
      return;
    }

    if (title === 'Mrs') {
      await this.mrsRadio.check();
      return;
    }

    throw new Error(`Unsupported title: ${title}`);
  }

  async fillAccountInformation(user) {
    if (hasOwn(user, 'title')) {
      await this.selectTitle(user.title);
    }

    if (hasOwn(user, 'password')) {
      await this.password.fill(user.password);
    }

    if (hasOwn(user, 'dateOfBirth')) {
      const { dateOfBirth } = user;

      if (hasOwn(dateOfBirth, 'day')) {
        await this.day.selectOption(dateOfBirth.day);
      }
      if (hasOwn(dateOfBirth, 'month')) {
        await this.month.selectOption(dateOfBirth.month);
      }
      if (hasOwn(dateOfBirth, 'year')) {
        await this.year.selectOption(dateOfBirth.year);
      }
    }

    if (hasOwn(user, 'newsletter')) {
      await this.newsletter.setChecked(user.newsletter);
    }

    if (hasOwn(user, 'specialOffers')) {
      await this.specialOffers.setChecked(user.specialOffers);
    }
  }

  async fillAddressInformation(user) {
    if (hasOwn(user, 'firstName')) {
      await this.firstName.fill(user.firstName);
    }
    if (hasOwn(user, 'lastName')) {
      await this.lastName.fill(user.lastName);
    }
    if (hasOwn(user, 'company')) {
      await this.company.fill(user.company);
    }
    if (hasOwn(user, 'address')) {
      await this.address.fill(user.address);
    }
    if (hasOwn(user, 'address2')) {
      await this.address2.fill(user.address2);
    }

    if (hasOwn(user, 'country')) {
      await this.country.selectOption({ label: user.country });
    }

    if (hasOwn(user, 'state')) {
      await this.state.fill(user.state);
    }
    if (hasOwn(user, 'city')) {
      await this.city.fill(user.city);
    }
    if (hasOwn(user, 'zipcode')) {
      await this.zipcode.fill(user.zipcode);
    }
    if (hasOwn(user, 'mobileNumber')) {
      await this.mobileNumber.fill(user.mobileNumber);
    }
  }

  async createAccount() {
    await this.createAccountButton.click();
  }

  async completeRegistration(user) {
    await this.fillAccountInformation(user);
    await this.fillAddressInformation(user);
    await this.createAccount();
  }
}

module.exports = SignupPage;
