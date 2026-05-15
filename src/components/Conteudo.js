import React, { useState } from "react";

import {
    View,
    Text,
    TextInput,
    TouchableHighlight,
    Image
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import { estilos } from "../styleSheet/estilos";

function Conteudo() {

    const [nome, setNome] = useState('');
    const [lanche, setLanche] = useState('Hambúrguer');
    const [observacao, setObservacao] = useState('');
    const [mensagem, setMensagem] = useState('');

    function fazerPedido() {

        if (nome == '') {
            setMensagem('Por favor, digite seu nome!');
        }
        else {

            setMensagem(
                `Pedido de: ${nome}\n` +
                `Lanche: ${lanche}\n` +
                `Observação: ${observacao}`
            );
        }
    }

    function imagemLanche() {

        if (lanche == 'Hambúrguer') {
            return require('../assets/hamburguer.png');
        }

        if (lanche == 'Pizza') {
            return require('../assets/pizza.png');
        }

        if (lanche == 'Hot Dog') {
            return require('../assets/hotdog.png');
        }
    }

    return (

        <View style={estilos.conteudo}>

            <Text style={estilos.titulo}>
                Lanchonete App
            </Text>

            <TextInput
                placeholder="Digite seu nome"
                style={estilos.input}
                value={nome}
                onChangeText={setNome}
            />

            <Text style={estilos.textoPicker}>
                Escolha seu lanche:
            </Text>

            <Picker
                selectedValue={lanche}
                style={estilos.picker}
                onValueChange={(itemValue) =>
                    setLanche(itemValue)
                }
            >
                <Picker.Item
                    label="Hambúrguer"
                    value="Hambúrguer"
                />

                <Picker.Item
                    label="Pizza"
                    value="Pizza"
                />

                <Picker.Item
                    label="Hot Dog"
                    value="Hot Dog"
                />
            </Picker>

            <Image
                source={imagemLanche()}
                style={estilos.imagem}
            />

            <TextInput
                placeholder="Observações (ex: sem cebola)"
                style={estilos.inputObservacao}
                multiline={true}
                value={observacao}
                onChangeText={setObservacao}
            />

            <TouchableHighlight
                style={estilos.botao}
                underlayColor="#3e8e41"
                onPress={fazerPedido}
            >
                <Text style={estilos.textoBotao}>
                    Fazer Pedido
                </Text>
            </TouchableHighlight>

            <Text style={estilos.mensagem}>
                {mensagem}
            </Text>

        </View>
    );
}

export default Conteudo;