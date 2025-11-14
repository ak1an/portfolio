import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

const Home = () => {
  const { t } = useTranslation();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <section 
      id="home" 
      className={`flex items-center justify-center ${
        darkMode ? 'bg-gray-900' : 'bg-gray-100'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -5 }}
            className="md:w-1/2 mb-8 sm:mb-10 md:mb-0 text-center md:text-left"
          >
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {t('home.title')}
            </h1>
            <h2 className={`text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}>
              {t('home.subtitle')}
            </h2>
            <p className={`text-base sm:text-lg mb-6 sm:mb-8 max-w-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('home.description')}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 sm:px-8 sm:py-3 rounded-full font-semibold ${
                darkMode 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'bg-indigo-500 text-white hover:bg-indigo-600'
              }`}
            >
              {t('navigation.projects')}
            </motion.button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            whileHover={{ scale: 1.03 }}
            className="md:w-1/2 flex justify-center mt-8 sm:mt-10 md:mt-0"
          >
            <div className={`rounded-2xl w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-72 lg:h-72 xl:w-80 xl:h-80 overflow-hidden border-4 shadow-xl ${
              darkMode ? 'border-indigo-500' : 'border-indigo-300'
            }`}>
              <img 
                src="/portfolio.jpg" 
                alt="Aktan Dev"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;