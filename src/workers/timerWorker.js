self.onmessage = function(event) {
    console.log('Worker recebeu: ', event.data);

    switch (event.data) {
        case 'FAVOR': {
            self.postMessage('Worker: Favor recebido!');
            break;
        }
        case 'FALA_OI': {
            self.postMessage('Worker: Oi!');
            break;
        }
        case 'FECHAR': {
            self.postMessage('Worker: Fechando...');
            self.close();
            break;
        }
        default: {
            self.postMessage('Worker: Comando desconhecido! Nao tendi');
        }
    }
};
