const path = require('path');
const dotenv = require('dotenv');
const webpack = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const Modes = {
    DEVELOPMENT: 'development',
    PRODUCTION: 'production',
};

dotenv.config();

module.exports = (env, { mode }) => {
    const isProduction = mode === Modes.PRODUCTION;
    
    const envConfig = {
        'process.env.NODE_ENV': JSON.stringify(mode),
        ...Object.keys(process.env).reduce((acc, key) => {
            acc[`process.env.${key}`] = JSON.stringify(process.env[key]);
            return acc;
        }, {})
    };

    return {
        mode,
        entry: path.join(__dirname, 'src', 'index.tsx'),
        resolve: {
            extensions: ['.tsx', '.ts', '.js', '.jsx'],
            fallback: {
                "stream": require.resolve("stream-browserify"),
                "buffer": require.resolve("buffer"),
                "path": false,
                "os": false,
                "crypto": false
            },
            alias: {
                '@': path.resolve(__dirname, 'src')
              }
        },
        output: {
            filename: '[name].[contenthash].js',
            chunkFilename: '[name].[contenthash].js',
            path: path.resolve(__dirname, 'build'),
            publicPath: '/',
        },
        module: {
            rules: [
                {
                    test: /\.(ts|tsx)?$/,
                    use: 'ts-loader',
                    exclude: /node_modules/,
                },
                {
                    test: /\.?js$/,
                    exclude: /node_modules/,
                    use: {
                        loader: 'babel-loader',
                    },
                },
                {
                    test: /\.(css|scss)?$/i,
                    use: ['style-loader', 'css-loader', 'sass-loader', 'postcss-loader'],
                },
                {
                    test: /\.svg$/,
                    use: ['@svgr/webpack'],
                },
            ],
        },
        plugins: [
            new webpack.ProvidePlugin({
                Buffer: ['buffer', 'Buffer'],
            }),
            new webpack.DefinePlugin(envConfig),
            new HtmlWebpackPlugin({
                template: path.join(__dirname, 'src', 'index.html'),
                // favicon: path.join(__dirname, 'src', 'assets/images/favicon.ico'),
            }),
			new CopyWebpackPlugin({
            patterns: [
                { from: 'public' }
            ]
            })
        ],

        optimization: {
            splitChunks: {
                chunks: 'all',
                maxInitialRequests: Infinity,
                minSize: 0,
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name(module) {
                            const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)[1];
                            return `vendor.${packageName.replace('@', '')}`;
                        },
                    },
                },
            },
        },

        performance: {
            hints: isProduction ? 'warning' : false,
            maxEntrypointSize: 512000,
            maxAssetSize: 512000,
        },

        devtool: isProduction ? 'source-map' : 'inline-source-map',

        devServer: {
            host: 'localhost',
            port: 3000,
            historyApiFallback: true,
        },
    };
};