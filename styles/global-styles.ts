import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    background: {
        flex:1,
        backgroundColor: Colors.calculadoraColors.Background,
    },
    CalculatorContainer:{
        flex:1,
        marginTop: 100,
        justifyContent: 'flex-end',
        paddingBottom: 20,
    },

    mainResult:{
        color: Colors.calculadoraColors.textPrimary,
        fontSize: 70,
        textAlign: 'right',
        fontWeight: 400
    },

    subResult:{
        color: Colors.calculadoraColors.secondary,
        textAlign:'right',
        fontSize:40,
        fontWeight:300
    },

    row:{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18,
        paddingHorizontal: 10,
    },

    button:{
        height: 80,
        width: 80,
        justifyContent: 'center',
        marginHorizontal: 10,
        backgroundColor: Colors.calculadoraColors.primary,
        borderRadius: 100,
        elevation: 2
    },

    buttonText:{
        textAlign: 'center',
        fontSize: 30,
        padding: 10,
        fontWeight: '600',
        fontFamily: 'SpaceMono'
    }
})