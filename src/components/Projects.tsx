import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import projects from '../data/projects';

const Projects = () => {
  const { t, i18n } = useTranslation();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  // Using projects data from external file

  return (
    <section 
      id="projects" 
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
          {t('projects.title')}
        </motion.h2>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 w-full max-w-6xl">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className={`rounded-2xl overflow-hidden shadow-xl flex flex-col h-full ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                {project.imageUrl ? (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-2xl"
                  />
                ) : (
                  <div className={`h-48 rounded-t-2xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center`}>
                    <span className="text-4xl sm:text-5xl"></span>
                  </div>
                )}
                <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
                  <h3 className={`text-lg sm:text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm sm:text-base mb-4 flex-grow ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {i18n.language === 'ru' ? project.description : project.description_en}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.1 }}
                        className={`text-xs px-2 py-1 sm:px-3 sm:py-1 rounded-full inline-block ${
                          darkMode ? 'bg-indigo-900 text-indigo-200' : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;