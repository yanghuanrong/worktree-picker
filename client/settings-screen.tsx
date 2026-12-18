import { useTranslation, type PluginHostProps } from "@getpaseo/plugin/client";
import { SettingsCard, SettingsSection } from "@getpaseo/plugin/client/ui";
import { Text, View } from "react-native";
import { messages } from "./messages";

export function WorktreePickerSettingsScreen(_props: PluginHostProps) {
  const { t } = useTranslation(messages);
  return (
    <SettingsSection title={t("settings.title")}>
      <SettingsCard>
        <View style={{ padding: 12 }}>
          <Text style={{ color: _props.theme.colors.foregroundMuted, fontSize: 13, lineHeight: 19 }}>{t("settings.description")}</Text>
        </View>
      </SettingsCard>
    </SettingsSection>
  );
}
