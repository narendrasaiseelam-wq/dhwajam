import { useState } from "react";
import { loadPortalState, savePortalState } from "../data/portalStore";
import PortalLogin from "./portal/PortalLogin";
import MemberDashboard from "./portal/MemberDashboard";
import CoachAdminDashboard from "./portal/CoachAdminDashboard";

export default function PortalApp({ onBackToWebsite }) {
  const [portalState, setPortalState] = useState(() => loadPortalState());
  const [session, setSession] = useState(null); // null | { role: 'member' | 'coach', userId }

  const updateState = (updater) => {
    setPortalState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      savePortalState(next);
      return next;
    });
  };

  const handleLoginSuccess = (nextSession) => {
    setSession(nextSession);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignOut = () => {
    setSession(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateTrainee = (userId, transform) => {
    updateState((prev) => ({
      ...prev,
      trainees: prev.trainees.map((t) =>
        t.userId === userId ? transform(t) : t
      ),
    }));
  };

  const handleAddTrainee = (newTrainee) => {
    updateState((prev) => ({
      ...prev,
      trainees: [newTrainee, ...prev.trainees],
    }));
  };

  const handlePublishNotification = ({ scope, targetUserId, title, message }) => {
    const timestamp = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (scope === "all") {
      const newBroadcast = {
        id: `bc-${Date.now()}`,
        title,
        message,
        createdAt: `Today • ${timestamp}`,
        scope: "all",
      };
      updateState((prev) => ({
        ...prev,
        broadcasts: [newBroadcast, ...prev.broadcasts],
      }));
      return;
    }

    if (targetUserId) {
      const newNotif = {
        id: `nt-${Date.now()}`,
        title,
        message,
        createdAt: `Today • ${timestamp}`,
        read: false,
      };
      handleUpdateTrainee(targetUserId, (t) => ({
        ...t,
        notifications: [newNotif, ...t.notifications],
      }));
    }
  };

  if (!session) {
    return (
      <PortalLogin
        trainees={portalState.trainees}
        onLoginSuccess={handleLoginSuccess}
        onBackToWebsite={onBackToWebsite}
      />
    );
  }

  if (session.role === "coach") {
    return (
      <CoachAdminDashboard
        trainees={portalState.trainees}
        broadcasts={portalState.broadcasts}
        onAddTrainee={handleAddTrainee}
        onUpdateTrainee={handleUpdateTrainee}
        onPublishNotification={handlePublishNotification}
        onSignOut={handleSignOut}
        onBackToWebsite={onBackToWebsite}
      />
    );
  }

  const activeTrainee =
    portalState.trainees.find((t) => t.userId === session.userId) ||
    portalState.trainees[0];

  if (!activeTrainee) {
    return (
      <PortalLogin
        trainees={portalState.trainees}
        onLoginSuccess={handleLoginSuccess}
        onBackToWebsite={onBackToWebsite}
      />
    );
  }

  return (
    <MemberDashboard
      trainee={activeTrainee}
      broadcasts={portalState.broadcasts}
      onToggleExercise={(exId) =>
        handleUpdateTrainee(activeTrainee.userId, (t) => ({
          ...t,
          exercises: t.exercises.map((ex) =>
            ex.id === exId ? { ...ex, done: !ex.done } : ex
          ),
        }))
      }
      onToggleDiet={(dietId) =>
        handleUpdateTrainee(activeTrainee.userId, (t) => ({
          ...t,
          dietPlan: t.dietPlan.map((d) =>
            d.id === dietId ? { ...d, done: !d.done } : d
          ),
        }))
      }
      onAddWater={(ml) =>
        handleUpdateTrainee(activeTrainee.userId, (t) => ({
          ...t,
          waterMl: Math.min(t.waterGoalMl + 1000, t.waterMl + ml),
        }))
      }
      onResetWater={() =>
        handleUpdateTrainee(activeTrainee.userId, (t) => ({
          ...t,
          waterMl: 0,
        }))
      }
      onMarkNotificationsRead={() =>
        handleUpdateTrainee(activeTrainee.userId, (t) => ({
          ...t,
          notifications: t.notifications.map((n) => ({ ...n, read: true })),
        }))
      }
      onSignOut={handleSignOut}
      onBackToWebsite={onBackToWebsite}
    />
  );
}
