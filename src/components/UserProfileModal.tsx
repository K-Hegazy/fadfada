import React from 'react';
import { useApp } from '../state/AppContext';
import { ProfileViewContent } from './ProfileViewContent';

export const UserProfileModal: React.FC = () => {
  const {
    profile: me,
    usersById,
    inspectedProfileUid,
    closeProfileModal,
    openProfileModal,
    openChatWith,
  } = useApp();

  const target = inspectedProfileUid ? usersById[inspectedProfileUid] : undefined;

  if (!inspectedProfileUid || !target || !me) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex bg-black/55 backdrop-blur-xs p-3 sm:p-4 fadfada-safe-top fadfada-safe-bottom"
      onClick={closeProfileModal}
    >
      <div
        className="m-auto w-full max-w-xl fadfada-modal-max-h overflow-y-auto fadfada-scroll rounded-xl shadow-2xl fadfada-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <ProfileViewContent
          target={target}
          onStartChat={(uid) => openChatWith(uid)}
          onInspectUser={(uid) => openProfileModal(uid)}
          onClose={closeProfileModal}
        />
      </div>
    </div>
  );
};
