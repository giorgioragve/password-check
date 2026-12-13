// პაროლის წაკითხვა prompt
const password = prompt('მოიფიქრე პაროლი:');

// Cancelის შმეთხვევა
if (password === null || password === '') {
    console.log('პაროლი არ ჩაწერე');
    alert('პაროლი არ ჩაწერე');
} else {
    const hasUpper = password !== password.toLowerCase();

    // სიმბოლოს შემოწმება
    const hasSymbol =
        password.includes('!') || password.includes('@') || password.includes('#');

    // პაროლის სიგრძე, სიმბოლოს შემცველობა და ა.შ
    console.log('სიგრძე:', password.length);
    console.log('დიდი ასო:', hasUpper);
    console.log('სიმბოლო:', hasSymbol);

    // სიძლიერის შეფასება
    let strength;
    if (password.length < 8) {
        strength = 'სუსტი — მინიმუმ 8 სიმბოლო სჭირდება';
    } else if (password.length >= 12 && hasUpper && hasSymbol) {
        strength = 'ძლიერი';
    } else if (hasUpper || hasSymbol) {
        strength = 'საშუალო';
    } else {
        strength = 'სუსტი — დაამატე დიდი ასო ან სიმბოლო (! @ #)';
    }

    // შედეგის დაბეჭდვა Console-ში
    console.log('შედეგი:', strength);

    // შედეგის ჩვენება alert-ით
    alert('პაროლის სიძლიერე: ' + strength);
}