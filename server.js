const express = require('express');
const https = require('https');
const path = require('path');

const app = express();
const URL_API = 'https://rickandmortyapi.com/api/character';

app.use(express.static(path.join(__dirname)));

let personagensCache = null;

function buscarPersonagens(callback) {
    if (personagensCache) {
        console.log('Retornando dados em cache');
        callback(personagensCache);
        return;
    }

    https.get(URL_API, (resposta) => {
        let dados = '';
        resposta.on('data', parte => {
            dados += parte;
        });
        resposta.on('end', () => {
            try {
                const json = JSON.parse(dados);
                personagensCache = json.results;
                callback(personagensCache);
            } catch (erro) {
                console.error('Erro ao fazer parse JSON:', erro);
                callback([]);
            }
        });
    }).on('error', (erro) => {
        console.error('Erro ao buscar personagens:', erro);
        callback([]);
    });
}

app.get('/personagens', (req, res) => {
    buscarPersonagens(personagens => {
        res.json(personagens);
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});