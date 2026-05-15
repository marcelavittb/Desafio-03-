import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#0F172A', 
    },

    conteudo: {
        flex: 1,
        backgroundColor: '#1E293B', 
        padding: 25,
        margin: 20,
        borderRadius: 25, 
        borderWidth: 1,
        borderColor: '#334155',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },

    titulo: {
        fontSize: 28,
        fontWeight: '900', 
        textAlign: 'center',
        marginBottom: 35,
        marginTop: 10,
        color: '#FDE047', 
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },

    input: {
        backgroundColor: '#334155',
        borderWidth: 1.5,
        borderColor: '#475569',
        borderRadius: 12,
        height: 55,
        paddingHorizontal: 15,
        marginBottom: 25,
        color: '#F8FAFC', 
        fontSize: 16,
    },

    textoPicker: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        color: '#94A3B8', 
        textTransform: 'uppercase',
    },

    picker: {
        backgroundColor: '#334155',
        color: '#F8FAFC',
        marginBottom: 25,
        borderRadius: 12,
    },

    imagem: {
        width: 130,
        height: 130,
        alignSelf: 'center',
        resizeMode: 'contain',
        marginBottom: 25,
        // Efeito de brilho atrás da imagem
        backgroundColor: 'rgba(253, 224, 71, 0.1)',
        borderRadius: 65,
    },

    inputObservacao: {
        backgroundColor: '#334155',
        borderWidth: 1.5,
        borderColor: '#475569',
        borderRadius: 12,
        height: 100,
        padding: 15,
        marginBottom: 25,
        textAlignVertical: 'top',
        color: '#F8FAFC',
        fontSize: 16,
    },

    botao: {
        backgroundColor: '#FDE047', 
        padding: 18,
        width: '100%', 
        alignSelf: 'center',
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: 25,
        elevation: 5,
    },

    textoBotao: {
        color: '#0F172A', 
        fontSize: 18,
        fontWeight: '800',
    },

    mensagem: {
        textAlign: 'left', 
        fontSize: 16,
        marginTop: 10,
        lineHeight: 24,
        color: '#FDE047',
        backgroundColor: 'rgba(0,0,0,0.2)',
        padding: 15,
        borderRadius: 10,
        fontStyle: 'italic',
        borderLeftWidth: 4,
        borderLeftColor: '#FDE047',
    },

});