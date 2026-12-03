import { Redirect } from "expo-router";
import Tabs from "expo-router/js-tabs";
import { useTheme } from "../../theme";
import { useLearn } from "../../learn/state";
import { LearnTabBar } from "../../learn/tab-bar";

/** Learn's four tabs under the floating tab bar. The first run goes through onboarding first. */
export default function TabsLayout() {
  const { c } = useTheme();
  const { ready, profile } = useLearn();
  if (!ready) return null;
  if (!profile.onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs tabBar={(props) => <LearnTabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: c.canvas } }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="practice" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}
