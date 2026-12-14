import { StatusBar } from "expo-status-bar";
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import {
  cores,
  cultos,
  cultosPorDia,
  eventos,
  formatarData,
  igreja,
  linkWhatsApp,
  ministerios,
  proximosEventos,
} from "@arca/shared";

export default function App() {
  const { contato, endereco } = igreja;

  return (
    <View style={estilos.tela}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={estilos.hero}>
          <Text style={estilos.heroPre}>SEJA BEM-VINDO À</Text>
          <Text style={estilos.heroTitulo}>{igreja.nome}</Text>
          <Text style={estilos.heroSlogan}>{igreja.slogan}</Text>
        </View>

        <Secao titulo="Cultos">
          {cultosPorDia(cultos).map(({ dia, cultos: doDia }) => (
            <View key={dia} style={estilos.cartao}>
              <Text style={estilos.cartaoTitulo}>{dia}</Text>
              {doDia.map((c) => (
                <Text key={c.nome} style={estilos.texto}>
                  <Text style={estilos.negrito}>{c.horario}</Text> · {c.nome}
                </Text>
              ))}
            </View>
          ))}
        </Secao>

        <Secao titulo="Próximos eventos">
          {proximosEventos(eventos).map((e) => (
            <View key={e.id} style={estilos.cartao}>
              <Text style={estilos.data}>
                {formatarData(e.data)}
                {e.horario ? ` · ${e.horario}` : ""}
              </Text>
              <Text style={estilos.cartaoTitulo}>{e.titulo}</Text>
              <Text style={estilos.textoSuave}>{e.descricao}</Text>
            </View>
          ))}
        </Secao>

        <Secao titulo="Ministérios">
          {ministerios.map((m) => (
            <View key={m.id} style={estilos.cartao}>
              <Text style={estilos.cartaoTitulo}>{m.nome}</Text>
              <Text style={estilos.textoSuave}>{m.descricao}</Text>
            </View>
          ))}
        </Secao>

        <Secao titulo="Contato">
          <View style={estilos.cartao}>
            <Text style={estilos.texto}>
              {endereco.logradouro} – {endereco.bairro}
            </Text>
            <Text style={estilos.texto}>
              {endereco.cidade}/{endereco.uf}
            </Text>
            {endereco.mapsUrl && (
              <Botao rotulo="Abrir no mapa" onPress={() => Linking.openURL(endereco.mapsUrl!)} />
            )}
            {contato.whatsapp && (
              <Botao
                rotulo="Falar no WhatsApp"
                cor="#25D366"
                onPress={() => Linking.openURL(linkWhatsApp(contato.whatsapp!, "Olá! Vim pelo app da Arca Sagrada."))}
              />
            )}
          </View>
        </Secao>
      </ScrollView>
    </View>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <View style={estilos.secao}>
      <Text style={estilos.secaoTitulo}>{titulo}</Text>
      <View style={estilos.barra} />
      {children}
    </View>
  );
}

function Botao({ rotulo, onPress, cor = cores.primaria }: { rotulo: string; onPress: () => void; cor?: string }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [estilos.botao, { backgroundColor: cor, opacity: pressed ? 0.8 : 1 }]}>
      <Text style={estilos.botaoTexto}>{rotulo}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  hero: { backgroundColor: cores.primaria, paddingTop: 96, paddingBottom: 48, paddingHorizontal: 24, alignItems: "center" },
  heroPre: { color: cores.destaque, letterSpacing: 3, fontSize: 12 },
  heroTitulo: { color: "#fff", fontSize: 30, fontWeight: "700", marginTop: 8, textAlign: "center" },
  heroSlogan: { color: "rgba(255,255,255,0.85)", fontSize: 16, marginTop: 8, textAlign: "center" },
  secao: { paddingHorizontal: 20, paddingTop: 32 },
  secaoTitulo: { fontSize: 22, fontWeight: "700", color: cores.texto },
  barra: { width: 48, height: 4, borderRadius: 2, backgroundColor: cores.destaque, marginTop: 6, marginBottom: 16 },
  cartao: {
    backgroundColor: cores.superficie,
    borderColor: cores.borda,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 4,
  },
  cartaoTitulo: { fontSize: 17, fontWeight: "600", color: cores.primaria },
  data: { fontSize: 12, fontWeight: "600", color: cores.madeira, textTransform: "uppercase" },
  texto: { fontSize: 15, color: cores.texto },
  textoSuave: { fontSize: 14, color: cores.textoSuave },
  negrito: { fontWeight: "700" },
  botao: { marginTop: 12, borderRadius: 999, paddingVertical: 12, alignItems: "center" },
  botaoTexto: { color: "#fff", fontWeight: "600" },
});
