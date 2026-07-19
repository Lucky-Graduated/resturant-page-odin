const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
	mode: process.env.NODE_ENV || "development",

	entry: "./src/index.js",

	output: {
		filename: "main.js",
		path: path.resolve(__dirname, "dist"),
		clean: true,
		publicPath: "/resturant-page-odin/",
	},

	devServer: {
		static: "./dist",
		open: true,
		hot: true,
	},

	plugins: [
		new HtmlWebpackPlugin({
			template: "./src/template.html",
		}),
	],

	module: {
		rules: [
			{
				test: /\.css$/i,
				use: ["style-loader", "css-loader"],
			},
		],
	},
};
