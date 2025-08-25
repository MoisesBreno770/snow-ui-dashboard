import { Link } from 'react-router-dom';
import logoLight from '../assets/images/logo/logoLight.png';
import logoDark from '../assets/images/logo/logoDark.png';
import { useTheme } from '../context/ThemeContext';

export const Logo = () => {
    const { theme } = useTheme();
     const logo = theme === 'dark' ? logoDark : logoLight;

    return (
        <Link to='/'>
            <img src={logo} alt="Logo Snow Ui"/>
        </Link>
    )
}