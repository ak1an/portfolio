import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

const Contact = () => {
  const { t } = useTranslation();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert(t('contact.send') + ' ' + t('home.title'));
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section 
      id="contact" 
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
          {t('contact.title')}
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ x: -5 }}
            className="md:w-1/2"
          >
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className={`block mb-2 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-3 py-2 sm:px-4 sm:py-3 rounded-xl ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 hover:bg-gray-600' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 hover:bg-white'
                  } border focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300`}
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className={`block mb-2 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-3 py-2 sm:px-4 sm:py-3 rounded-xl ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 hover:bg-gray-600' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 hover:bg-white'
                  } border focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300`}
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className={`block mb-2 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`w-full px-3 py-2 sm:px-4 sm:py-3 rounded-xl ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 hover:bg-gray-600' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 hover:bg-white'
                  } border focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300`}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold shadow-lg ${
                  darkMode 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                } transition-all duration-300`}
              >
                {t('contact.send')}
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ x: 5 }}
            className="md:w-1/2"
          >
            <div className={`rounded-2xl p-5 sm:p-6 md:p-8 h-full shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-xl sm:text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {t('contact.title')}
              </h3>
              <p className={`mb-5 sm:mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('home.description')}
              </p>
              
              <div className="space-y-3 sm:space-y-4">
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <span className="text-indigo-500 text-base sm:text-lg">📧</span>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Email
                    </h4>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      pluton200909@gmail.com
                    </p>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <span className="text-indigo-500 text-base">📱</span>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Phone
                    </h4>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      +996 (555) 717-438
                    </p>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <span className="text-indigo-500 text-base">📍</span>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Location
                    </h4>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Bishkek
                    </p>
                  </div>
                </motion.div>
                
                {/* Social Media Links */}
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      GitHub
                    </h4>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`hover:underline text-xs sm:text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      github.com/ak1an
                    </a>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-.962 6.502-.059.205-.172.303-.338.309l-2.27-.153s-.175-.012-.249-.012c-.09 0-.234.02-.35.078-.117.059-.208.155-.205.326.002.172.216 1.11.216 1.11s.104.196.185.243a.387.387 0 0 1 .174.298c.003.17-.082.241-.152.241l-2.22-.147c-.09-.006-.165-.01-.165-.01-.1-.005-.21-.064-.272-.227-.058-.162-.235-1.103-.235-1.103s-.023-.076-.023-.174c.006-.17.076-.23.176-.23.082 0 .223.039.348.078l.028-2.522s-1.19-.354-1.647-.803c-.64-.629-.933-1.583-.933-2.317 0-1.396 1.261-2.513 2.612-2.513.76 0 1.513.325 1.999.897l.083-.05c.02-.075.08-.24.184-.25.079-.007.126.042.126.14 0 .097-.08.398-.105.524-.025.125-.18.207-.18.207l.31.075c.19.045.31.162.345.25.037.088.046.25.046.35 0 .097-.08.193-.08.193s-.24.12-.273.25c-.033.13-.033.25-.033.25.002.097.08.156.08.156s.16.08.26.075c.1-.005.24-.05.334-.085.093-.035.21-.05.3-.05.09 0 .2.035.28.085.08.05.18.12.26.2.08.08.14.18.18.28.04.1.06.22.06.33 0 .11-.02.22-.06.32-.04.1-.1.19-.18.27-.08.08-.18.15-.28.2-.1.05-.22.08-.33.08-.11 0-.22-.03-.32-.08-.1-.05-.19-.12-.26-.2-.07-.08-.12-.18-.15-.28-.03-.1-.04-.21-.04-.32 0-.11.01-.22.04-.32.03-.1.08-.19.15-.27.07-.08.16-.15.26-.2.1-.05.21-.08.32-.08.11 0 .22.03.32.08.1.05.19.12.26.2.07.08.12.18.15.28.03.1.04.21.04.32 0 .11-.01.22-.04.32-.03.1-.08.19-.15.27-.07.08-.16.15-.26.2-.1.05-.21.08-.32.08-.11 0-.22-.03-.32-.08-.1-.05-.19-.12-.26-.2-.07-.08-.12-.18-.15-.28-.03-.1-.04-.21-.04-.32 0-.11.01-.22.04-.32.03-.1.08-.19.15-.27.07-.08.16-.15.26-.2.1-.05.21-.08.32-.08.11 0 .22.03.32.08.1.05.19.12.26.2.07.08.12.18.15.28.03.1.04.21.04.32z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Telegram
                    </h4>
                    <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className={`hover:underline text-xs sm:text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      @akoxs3
                    </a>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 12.5c-.83 2.33-2.5 4-5.5 4-3.31 0-6-2.69-6-6s2.69-6 6-6c3.01 0 4.67 1.67 5.5 4h-2.5c-.75-1.5-2.25-2.5-4-2.5-2.76 0-5 2.24-5 5s2.24 5 5 5c1.75 0 3.25-1 4-2.5h2.5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      WhatsApp
                    </h4>
                    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className={`hover:underline text-xs sm:text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      +996 (555) 717-438
                    </a>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      TikTok
                    </h4>
                    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className={`hover:underline text-xs sm:text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      @akoxs3
                    </a>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center">
                  <div className={`mr-3 p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-indigo-100'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 12.5c-.83 2.33-2.5 4-5.5 4-3.31 0-6-2.69-6-6s2.69-6 6-6c3.01 0 4.67 1.67 5.5 4h-2.5c-.75-1.5-2.25-2.5-4-2.5-2.76 0-5 2.24-5 5s2.24 5 5 5c1.75 0 3.25-1 4-2.5h2.5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Instagram
                    </h4>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`hover:underline text-xs sm:text-sm ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      @ako.rx
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;