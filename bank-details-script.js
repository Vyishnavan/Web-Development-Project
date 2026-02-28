document.getElementById('bank-details-form').addEventListener('submit', handlePayment);

function handlePayment(event) {
    event.preventDefault();

    
    var cardholder = document.getElementById('cardholder').value;
    var cardNumber = document.getElementById('card-number').value;
    var cvv = document.getElementById('cvv').value;
    var expiryDate = document.getElementById('expiry-date').value;

    
    alert('Payment successful! Thank you for your purchase.');

    
    localStorage.removeItem('cartItems');
    window.location.href = 'confirmation-page.html'; 
}