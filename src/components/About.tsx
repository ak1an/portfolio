import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import i18n from '../i18n';

const About = () => {
  const { t } = useTranslation();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <section 
      id="about" 
      className={`py-16 sm:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-12 md:mb-16 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          {t('about.title')}
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ x: -10 }}
            className="md:w-1/2 mb-6 sm:mb-8 md:mb-0"
          >
            <div className={`rounded-2xl p-5 sm:p-6 md:p-8 shadow-xl ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <div className="mb-4 sm:mb-6">
                <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {t('about.name')}
                </h3>
                <p className={`mt-1 sm:mt-2 text-sm sm:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('about.age')}
                </p>
              </div>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('about.description')}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ x: 10 }}
            className="md:w-1/2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { name: 'HTML', description: 'Creating semantic structure of web pages', description_ru: 'Создание семантической структуры веб-страниц' },
                { name: 'CSS', description: 'Styling and responsive interface design', description_ru: 'Стилизация и адаптивный дизайн интерфейсов' },
                { name: 'JavaScript', description: 'Interactive web applications and frontend logic', description_ru: 'Интерактивные веб-приложения и логика фронтенда' },
                { name: 'React', description: 'Building component-based user interfaces', description_ru: 'Создание компонентных пользовательских интерфейсов' },
                { name: 'Redux', description: 'State management for complex applications', description_ru: 'Управление состоянием сложных приложений' },
                { name: 'Tailwind CSS', description: 'Fast and efficient styling with utility-first approach', description_ru: 'Быстрая и эффективная стилизация с помощью utility-first подхода' },
                { name: 'Git/GitHub', description: 'Version control and collaborative development', description_ru: 'Контроль версий и совместная разработка' }
              ].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className={`p-3 sm:p-4 rounded-xl shadow-md ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-white text-indigo-800'
                  }`}
                >
                  <h4 className="font-bold text-base sm:text-lg mb-1">{skill.name}</h4>
                  <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {i18n.language === 'ru' ? skill.description_ru : skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <h3 className={`text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {i18n.language === 'ru' ? 'Языки' : 'Languages'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto px-2 sm:px-4">
            {[{
              name: 'English',
              level: 'A2',
              description: 'Working proficiency for technical documentation and communication',
              description_ru: 'Рабочее знание для технической документации и общения'
            }, {
              name: 'Russian',
              level: 'Native',
              description: 'Native fluency for professional and personal communication',
              description_ru: 'Родной уровень для профессионального и личного общения'
            }, {
              name: 'Kyrgyz',
              level: 'Native',
              description: 'Native fluency for cultural and family communication',
              description_ru: 'Родной уровень для культурного и семейного общения'
            }].map((language, index) => (
              <motion.div
                key={language.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`p-3 sm:p-4 rounded-xl text-center shadow-md ${
                  darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
                }`}
              >
                <h4 className="font-bold text-base sm:text-lg mb-1">{language.name}</h4>
                <p className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} mb-2`}>
                  {language.level}
                </p>
                <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {i18n.language === 'ru' ? language.description_ru : language.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;