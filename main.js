const app = Vue.createApp({
    data() {
        return {
            product: 'Socks',
            description: 'Those sock are so confrotable!',
            image: './assets/images/socks_green.jpg',
            url: 'https://www.youtube.com/',
            inventory: 10,
            onSale: true
        }
    }
})