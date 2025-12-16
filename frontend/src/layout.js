import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

function Layout() {
    return (
        <div>
            <Header />
            <main>{props.children}</main>
            <Footer />
        </div>
    );
}

export default Layout;
