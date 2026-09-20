import React, { useMemo, useState } from "react";
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";

const seed = [
  { id: "1", title: "iPhone 15 Pro", price: 699, location: "New York, NY", category: "Electronics" },
  { id: "2", title: "Toyota Camry 2021", price: 18900, location: "Dallas, TX", category: "Cars" },
  { id: "3", title: "Modern Sofa", price: 250, location: "Chicago, IL", category: "Home" },
  { id: "4", title: "Mountain Bike", price: 450, location: "Denver, CO", category: "Sports" },
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [query, setQuery] = useState("");
  const [listings, setListings] = useState(seed);
  const [favorites, setFavorites] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", location: "", category: "Other" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return listings;
    return listings.filter(x =>
      `${x.title} ${x.location} ${x.category}`.toLowerCase().includes(q)
    );
  }, [query, listings]);

  const toggleFavorite = (id) =>
    setFavorites(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);

  const addListing = () => {
    if (!form.title || !form.price || !form.location) {
      Alert.alert("Missing information", "Please enter title, price and location.");
      return;
    }
    setListings(v => [{
      id: String(Date.now()),
      title: form.title,
      price: Number(form.price),
      location: form.location,
      category: form.category || "Other"
    }, ...v]);
    setForm({ title: "", price: "", location: "", category: "Other" });
    setTab("Home");
    Alert.alert("Listing created", "Your item is now visible in this demo app.");
  };

  const money = n => `$${Number(n).toLocaleString("en-US")}`;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>US Market</Text>
          <Text style={styles.sub}>Buy & Sell across the USA</Text>
        </View>
        <View style={styles.badge}><Text style={styles.badgeText}>USA</Text></View>
      </View>

      {tab === "Home" && (
        <View style={styles.content}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cars, phones, furniture..."
            style={styles.search}
          />
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Latest listings</Text>
            <Text style={styles.count}>{filtered.length} items</Text>
          </View>
          <FlatList
            data={filtered}
            keyExtractor={x => x.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.photo}><Text style={styles.photoText}>PHOTO</Text></View>
                <View style={{flex: 1}}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.title}>{item.title}</Text>
                    <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                      <Text style={styles.heart}>{favorites.includes(item.id) ? "♥" : "♡"}</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.price}>{money(item.price)}</Text>
                  <Text style={styles.meta}>{item.category} • {item.location}</Text>
                  <TouchableOpacity style={styles.chatBtn} onPress={() => Alert.alert("Seller chat", "Chat will be connected to the online database in the next step.")}>
                    <Text style={styles.chatText}>Message seller</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      )}

      {tab === "Sell" && (
        <View style={styles.content}>
          <Text style={styles.pageTitle}>Sell an item</Text>
          <TextInput style={styles.input} placeholder="Item title" value={form.title} onChangeText={v=>setForm({...form,title:v})}/>
          <TextInput style={styles.input} placeholder="Price (USD)" keyboardType="numeric" value={form.price} onChangeText={v=>setForm({...form,price:v})}/>
          <TextInput style={styles.input} placeholder="City, State" value={form.location} onChangeText={v=>setForm({...form,location:v})}/>
          <TextInput style={styles.input} placeholder="Category" value={form.category} onChangeText={v=>setForm({...form,category:v})}/>
          <TouchableOpacity style={styles.primary} onPress={addListing}><Text style={styles.primaryText}>Post listing</Text></TouchableOpacity>
        </View>
      )}

      {tab === "Favorites" && (
        <View style={styles.content}>
          <Text style={styles.pageTitle}>Favorites</Text>
          {listings.filter(x=>favorites.includes(x.id)).map(x => (
            <View key={x.id} style={styles.smallCard}>
              <Text style={styles.title}>{x.title}</Text>
              <Text style={styles.price}>{money(x.price)}</Text>
              <Text style={styles.meta}>{x.location}</Text>
            </View>
          ))}
          {favorites.length === 0 && <Text style={styles.empty}>No favorites yet. Tap ♡ on a listing.</Text>}
        </View>
      )}

      {tab === "Profile" && (
        <View style={styles.content}>
          <Text style={styles.pageTitle}>My profile</Text>
          <View style={styles.profileBox}>
            <Text style={styles.avatar}>U</Text>
            <Text style={styles.title}>Guest seller</Text>
            <Text style={styles.meta}>Login, seller profile, chat and verification will be connected to the online database next.</Text>
          </View>
        </View>
      )}

      <View style={styles.nav}>
        {["Home","Sell","Favorites","Profile"].map(x => (
          <TouchableOpacity key={x} style={styles.navItem} onPress={()=>setTab(x)}>
            <Text style={[styles.navIcon, tab===x && styles.active]}>{x==="Home"?"⌂":x==="Sell"?"＋":x==="Favorites"?"♡":"●"}</Text>
            <Text style={[styles.navText, tab===x && styles.active]}>{x}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#fff"},
  header:{paddingHorizontal:20,paddingTop:12,paddingBottom:14,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  brand:{fontSize:28,fontWeight:"800"},
  sub:{color:"#666",marginTop:3},
  badge:{backgroundColor:"#111",paddingHorizontal:12,paddingVertical:8,borderRadius:18},
  badgeText:{color:"#fff",fontWeight:"800"},
  content:{flex:1,paddingHorizontal:16},
  search:{borderWidth:1,borderColor:"#ddd",borderRadius:14,paddingHorizontal:15,paddingVertical:13,fontSize:16,marginBottom:16,backgroundColor:"#fafafa"},
  rowBetween:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  sectionTitle:{fontSize:20,fontWeight:"800",marginBottom:10},
  count:{color:"#777"},
  card:{flexDirection:"row",gap:12,borderWidth:1,borderColor:"#eee",borderRadius:16,padding:12,marginBottom:12},
  photo:{width:92,height:92,borderRadius:12,backgroundColor:"#e9eef5",alignItems:"center",justifyContent:"center"},
  photoText:{color:"#738095",fontSize:11,fontWeight:"700"},
  title:{fontSize:16,fontWeight:"700"},
  price:{fontSize:18,fontWeight:"800",marginTop:4},
  meta:{color:"#777",marginTop:4},
  heart:{fontSize:25},
  chatBtn:{marginTop:9,backgroundColor:"#111",borderRadius:9,paddingVertical:8,paddingHorizontal:10,alignSelf:"flex-start"},
  chatText:{color:"#fff",fontWeight:"700",fontSize:12},
  pageTitle:{fontSize:25,fontWeight:"800",marginBottom:18},
  input:{borderWidth:1,borderColor:"#ddd",borderRadius:12,padding:14,fontSize:16,marginBottom:12},
  primary:{backgroundColor:"#111",padding:15,borderRadius:12,alignItems:"center",marginTop:4},
  primaryText:{color:"#fff",fontWeight:"800",fontSize:16},
  smallCard:{borderWidth:1,borderColor:"#eee",borderRadius:14,padding:14,marginBottom:10},
  empty:{color:"#777",textAlign:"center",marginTop:30},
  profileBox:{borderWidth:1,borderColor:"#eee",borderRadius:18,padding:20,alignItems:"center"},
  avatar:{width:70,height:70,borderRadius:35,backgroundColor:"#111",color:"#fff",textAlign:"center",textAlignVertical:"center",fontSize:30,fontWeight:"800",paddingTop:15,marginBottom:12},
  nav:{height:70,borderTopWidth:1,borderTopColor:"#eee",flexDirection:"row",justifyContent:"space-around",alignItems:"center",backgroundColor:"#fff"},
  navItem:{alignItems:"center",minWidth:70},
  navIcon:{fontSize:22,color:"#777"},
  navText:{fontSize:11,color:"#777",marginTop:2},
  active:{color:"#111",fontWeight:"800"}
});
