import * as React from 'react';
import '@/styles/globals.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { SessionProvider } from 'next-auth/react';
import { ToastContainer } from 'react-toastify';
import Layout from '@/components/Layout';
import { Provider } from 'react-redux';
import { store } from '@/redux/store/store';
import SessionReduxBridge from '@/components/SessionReduxBridge';
import withAuth from '@/utils/withAuth';

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const WrappedComponent = withAuth(Component);

  return (
    <Provider store={store}>
      <SessionProvider session={session}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <SessionReduxBridge />
          <Layout>
            <WrappedComponent {...pageProps} />
          </Layout>
          <ToastContainer position="top-right" autoClose={2000} />
        </ThemeProvider>
      </SessionProvider>
    </Provider>
  );
}
