const path = require('path');
const dotenv = require('dotenv');
const e = require('express');
dotenv.config({
    quiet: true,
    path: path.resolve(__dirname, '..','.env')
});

const userRoutes = require('./routes/user.routes');
const express = require('express');

const PORT = process.env.PORT;
const publicPath = path.join(__dirname, '..', 'public');
const pagesPath = path.join(publicPath, 'pages');
const assetsPath = path.join(publicPath, 'assets');

const sgbd = express();

sgbd.use(express.json());

sgbd.listen(PORT, function(){
    console.log(`rodando em http://localhost:${PORT}`);
});

// a rota para a pagina index.html
sgbd.use(express.static(pagesPath));
// rota para o assets
sgbd.use("/assets", express.static(assetsPath));

sgbd.use('/users', require('./routes/user.routes'));