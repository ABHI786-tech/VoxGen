import { NativeTabs } from "expo-router/native-tabs";
import { Keyboard, Platform } from "react-native";

import WebTabs from "@/components/web-tabs";
import { useEffect, useState } from "react";
import { useStudioStore } from "@/store/studio-store";

export default function TabLayout() {
const [keyboardOpen, setKeyboardOpen] = useState(false);
const inputFocused = useStudioStore((state) => state.inputFocused);

useEffect(() => {
  if (Platform.OS !== "android") return;
  const show = Keyboard.addListener("keyboardDidShow", () =>
    setKeyboardOpen(true),
  );
  const hide = Keyboard.addListener("keyboardDidHide", () => {
    setKeyboardOpen(false);
    useStudioStore.getState().setInputFocused(false);
  });
  return () => {
    show.remove();
    hide.remove();
  };
}, []);
  if (Platform.OS === "web") {
    return <WebTabs />;
  }

  return (
    // <NativeTabs tabBarRespectsIMEInsets={false} hidden={keyboardOpen}>

    <NativeTabs
      tabBarRespectsIMEInsets={false}
      hidden={Platform.OS === "android" && (inputFocused || keyboardOpen)}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="voice">
        <NativeTabs.Trigger.Icon
          sf="person.wave.2.fill"
          md="record_voice_over"
        />
        <NativeTabs.Trigger.Label>Voice</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="studio">
        <NativeTabs.Trigger.Icon sf="mic.fill" md="mic" />
        <NativeTabs.Trigger.Label>Studio</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Icon sf="books.vertical.fill" md="library_music" />
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
