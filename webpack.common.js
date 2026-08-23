import path from 'node:path';
import HtmlWebpackPlugin from 'html-webpack-plugin';

export default {
    entry : "./src/index.js",
    output : {
        filename : "index.js",
        path: path.resolve(import.meta.dirname, "dist"),
        clean: true,
    },
    plugins : [
        new HtmlWebpackPlugin({
            template: "./src/template.html",
        }),
    ],
    moduel : [
        {
            rule: /\.html$/i,
            use: ["html-loader"]
        }, 
        {
            rule: /\.css$/i,
            use: ["style-loader", "css-loader"]
        },
        {
            rule: /\.(png|jpg|svg|jped|git)$/i,
            use: "asset/resource"
        }
    ]
}