import * as Notifications from 'expo-notifications';

export const setupNotifications = () => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowAlert: true, shouldPlaySound: true }),
  });
  Notifications.requestPermissionsAsync();
  Notifications.addNotificationResponseReceivedListener(response => {
    console.log('Thông báo SOS:', response);
  });
};

export const triggerNotification = (title, body) => {
  Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: null,
  });
};