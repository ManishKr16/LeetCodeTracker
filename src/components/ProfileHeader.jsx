import { motion } from 'framer-motion';
import { MapPin, Building2, GraduationCap, ExternalLink } from 'lucide-react';

const ProfileHeader = ({ profile, username }) => {
  const avatarUrl = profile?.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${username}`;
  const displayName = profile?.name || username;
  const ranking = profile?.ranking && profile.ranking < 5000000
    ? `#${Number(profile.ranking).toLocaleString()}`
    : 'Unranked';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, rotateX: 2, rotateY: -1, scale: 1.01 }}
      className="card p-6 tilt-card group"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-gray-100 dark:border-[#30363d] shadow-sm transition-colors"
          >
            <img
              src={avatarUrl}
              alt={displayName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://api.dicebear.com/7.x/identicon/svg?seed=${username}`;
              }}
            />
          </motion.div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors">{displayName}</h2>
            <motion.span 
              whileHover={{ scale: 1.1, rotate: -2 }}
              className="px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[#ffa116] text-xs font-semibold transition-colors"
            >
              @{username}
            </motion.span>
          </div>

          {profile?.aboutMe && (
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-2 line-clamp-1 transition-colors">{profile.aboutMe}</p>
          )}

          <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400 transition-colors">
            {profile?.country && (
              <span className="flex items-center gap-1 group-hover:text-blue-500 transition-colors">
                <MapPin size={13} className="opacity-70" />
                {profile.country}
              </span>
            )}
            {profile?.company && (
              <span className="flex items-center gap-1 group-hover:text-purple-500 transition-colors">
                <Building2 size={13} className="opacity-70" />
                {profile.company}
              </span>
            )}
            {profile?.school && (
              <span className="flex items-center gap-1 group-hover:text-green-500 transition-colors">
                <GraduationCap size={13} className="opacity-70" />
                {profile.school}
              </span>
            )}
          </div>

          {/* Skill tags */}
          {profile?.skillTags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {profile.skillTags.map((tag) => (
                <motion.span 
                  key={tag} 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-[#161b22] border border-transparent dark:border-[#30363d] text-gray-600 dark:text-gray-300 text-[11px] font-medium transition-all"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          )}
        </div>

        {/* Rank + View Profile */}
        <div className="flex-shrink-0 flex flex-col items-center gap-2">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="card px-5 py-3 text-center transition-all group-hover:border-[#ffa116]"
          >
            <div className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-0.5">
              Rank
            </div>
            <div className="text-lg font-bold text-gray-900 dark:text-gray-100 transition-colors">{ranking}</div>
          </motion.div>
          <motion.a
            whileHover={{ scale: 1.05, x: 2 }}
            href={`https://leetcode.com/u/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#ffa116] transition-colors"
          >
            <ExternalLink size={11} />
            View on LeetCode
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileHeader;
