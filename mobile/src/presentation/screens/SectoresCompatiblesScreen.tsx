import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Baby,
  Car,
  Clapperboard,
  Cpu,
  Dumbbell,
  Gamepad2,
  GraduationCap,
  Heart,
  House,
  Leaf,
  PawPrint,
  Plane,
  Shirt,
  Sparkles,
  Tag,
  Utensils,
  Wallet,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius, shadow } from '../theme';
import { useCreatorAnalysis } from '../hooks/useCreatorAnalysis';
import type { SectorAffinity } from '../../domain/brand-matching/SectorAffinity';

const ICON_BOX_SIZE = 40;
const SECTOR_ICON_SIZE = 20;
const CARD_PADDING = 20;

// Palabras clave (sin tildes, en minúsculas) → ícono. Gana la primera que aparezca en la categoría.
const CATEGORY_ICONS: readonly [readonly string[], LucideIcon][] = [
  [['finanz', 'emprend', 'banc', 'invers', 'cripto', 'seguro'], Wallet],
  [['videojuego', 'gaming', 'esport'], Gamepad2],
  [['tecnolog', 'gadget', 'software', 'electron'], Cpu],
  [['educa', 'curso', 'aprendiz', 'formacion'], GraduationCap],
  [['moda', 'ropa', 'calzado'], Shirt],
  [['belleza', 'maquillaje', 'cosmetic', 'cuidado personal'], Sparkles],
  [['viaje', 'turismo', 'hotel'], Plane],
  [['deporte', 'fitness', 'gimnasio'], Dumbbell],
  [['comida', 'aliment', 'bebida', 'gastronom', 'restaur'], Utensils],
  [['salud', 'bienestar'], Heart],
  [['hogar', 'decoracion', 'inmobili'], House],
  [['auto', 'motor', 'vehicul'], Car],
  [['entreten', 'cine', 'musica', 'streaming'], Clapperboard],
  [['mascota'], PawPrint],
  [['bebe', 'infantil', 'familia', 'maternidad'], Baby],
  [['sostenib', 'ecolog', 'medio ambiente'], Leaf],
];

function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function iconFor(category: string): LucideIcon {
  const texto = normalizar(category);
  const match = CATEGORY_ICONS.find(([claves]) => claves.some((k) => texto.includes(k)));
  return match ? match[1] : Tag;
}

function SectorCard({ category, reason }: SectorAffinity) {
  const Icon = iconFor(category);
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.iconBox}>
          <Icon size={SECTOR_ICON_SIZE} color={colors.action.primary} />
        </View>
        <Text style={styles.cardName}>{category}</Text>
      </View>
      {reason.trim() !== '' && <Text style={styles.cardReason}>{reason}</Text>}
    </View>
  );
}

type Props = {
  onContact?: () => void;
  onCancel?: () => void;
};

export default function SectoresCompatiblesScreen({
  onContact,
  onCancel,
}: Props) {
  const { creator } = useCreatorAnalysis();
  const sectores = creator?.sectorAffinities ?? [];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content"/>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Sectores Compatibles</Text>
          <Text style={styles.subtitle}>
            Industrias afines al contenido del creador y el motivo de cada una.
          </Text>
        </View>

        <View style={styles.list}>
          {!creator ? (
            <Text style={styles.empty}>No hay un análisis cargado.</Text>
          ) : sectores.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.empty}>
                El análisis no identificó sectores afines para este perfil.
              </Text>
            </View>
          ) : (
            sectores.map((item, i) => (
              <SectorCard key={`${item.category}-${i}`} {...item} />
            ))
          )}
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label="Contactar Influencer"
            onPress={onContact}
            backgroundColor={colors.action.positive}
            textColor={colors.text.onPositive}
          />
          <PrimaryButton
            label="Cancelar Contratación"
            onPress={onCancel}
            backgroundColor={colors.action.neutral}
            textColor={colors.text.onPrimary}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.page },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: spacing.xl,
  },
  header: { gap: spacing.xs },
  title: { ...typography.titleLarge, color: colors.text.primary },
  subtitle: { ...typography.secondary, color: colors.text.secondary },
  list: { gap: spacing.md },
  card: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.lg,
    padding: CARD_PADDING,
    gap: spacing.md,
    ...shadow.soft,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    borderRadius: radius.md,
    backgroundColor: colors.bg.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardName: { flex: 1, ...typography.bodyStrong, color: colors.text.primary },
  cardReason: { ...typography.secondary, color: colors.text.secondary },
  emptyCard: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.lg,
    padding: CARD_PADDING,
  },
  empty: { ...typography.secondary, color: colors.text.secondary },
  actions: { gap: spacing.md, marginTop: 'auto' },
});
