import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container:{
        flex: 1,
        width: '100%',
        backgroundColor: '#050102',
        alignItems: 'center',
        justifyContent: 'center'
    },
    cameraBox:{
        position: 'relative',
        borderWidth: 2,
        width: 350,
        height: "90%",
        overflow: 'hidden',
        borderRadius: 10,
        borderColor: '#e4c335',
    },
    triangleCorner:{
        position: 'absolute',
        width: 0,
        height: 0,
        borderStyle: "solid",
        borderTopWidth: 20,
        borderTopColor: '#e4c335',
        borderRightWidth: 20,
        borderRightColor: "transparent"
    },
    topRight:{
        top: 0,
        right: 0,
        transform:[{rotate: "90deg"}],
    },
    bottomLeft:{
        bottom: 0,
        left: 0,
        transform:[{rotate: "-90deg"}],
    },
    bottomRigth:{
        bottom: 0,
        right: 0,
        transform:[{rotate: "180deg"}],
    },
})