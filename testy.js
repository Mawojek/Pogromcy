const{podziel, loguj} = require('./function');
       
    test('null', () => {

        loguj();

        expect(login).not.toBeNull();
        expect(password).not.toBeNull();

    });

    test('ad', () => {

        loguj();

        expect(log).toMatch(/ad/);

    });

    test('dzielenie przez 0 wyrzuca błąd', () => {

        expect(() => podziel(4, 0)).toThrow();

    });