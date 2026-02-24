import { Platform } from "react-native";

export const GenerateHTML = (value: any) => {
  if (Platform.OS === 'ios') {
    return {
      html: `<!DOCTYPE html>
           <html>
             <head>
               <title>My WebView </title>
               <style>
               body{
               width:90%,
               text-aligh:'center'
               }
                 p {
                  color: #000000;
                   font-size:100;
                   font-family: 'AspiraWide-Regular',
                   }
                   li{
                    color: #000000;
                   font-size:100;
                   font-family: 'AspiraWide-Regular',
                   }
               </style>
             </head>
             <body>
             <div>
             <p>
             ${value}
             </p>
             </div>
             </body>
             </html>
             `}

  } else {
    return {
      html: `<!DOCTYPE html>
           <html>
             <head>
               <title>My WebView </title>
               <style>
               body{
               width:90%,
               text-aligh:'center'
               }
                 p {
                  color: #000000;
                   font-size:65px;
                   font-family: 'AspiraWide-Regular',
                   }
                   li{
                    color: #000000;
                   font-size:60px;
                   font-family: 'AspiraWide-Regular',
                   }
               </style>
             </head>
             <body>
                <div>
             ${value}
             </div>
             </body>
           </html>
        `}
  }
}



export const tagsStyles = {
  h1: {
    fontSize: 20,
    fontFamily: 'AspiraWide-Regular',
    color: '#000000',
  },
  p: {
    fontSize: 18,
    fontFamily: 'AspiraWide-Regular',
    color: '#000000',
    marginBottom: 0
  },
  li: {
    fontSize: 18,
    fontFamily: 'AspiraWide-Regular',
    color: '#000000',
  },
};