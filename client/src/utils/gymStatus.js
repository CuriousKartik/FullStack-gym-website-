// Matches the original gymStatus() logic exactly.
export const getGymStatus = () => {
  const hour = new Date().getHours();
  const isOpen = (hour >= 6 && hour < 12) || (hour >= 17 && hour < 23);
  return isOpen
    ? { text: "🟢 Gym is OPEN", color: "lime" }
    : { text: "🔴 Gym is CLOSED", color: "red" };
};
