export default {
    publicDir: false,

    build: {
        outDir: './public',    
        emptyOutDir: true,    
    },

    server: {
        proxy: {
            '/photos': 'http://localhost:3000',
        },
    },
};