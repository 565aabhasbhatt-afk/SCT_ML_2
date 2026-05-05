import pandas as pd
import joblib
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

# Load dataset
df = pd.read_csv("Mall_Customers.csv")

print("Dataset loaded")
print(df.head())

# -------------------------
# FEATURES SELECTION
# -------------------------
# We do NOT use CustomerID (useless for ML)
# Gender can be used, but clustering works best without it for this dataset

X = df[["Age", "Annual Income (k$)", "Spending Score (1-100)"]]

# -------------------------
# SCALING (VERY IMPORTANT)
# -------------------------
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

print("Data scaled successfully")

# -------------------------
# TRAIN KMEANS MODEL
# -------------------------
kmeans = KMeans(n_clusters=5, random_state=42, n_init=10)
kmeans.fit(X_scaled)

labels = kmeans.labels_

# Add cluster labels to dataset
df["Cluster"] = labels

# -------------------------
# EVALUATION
# -------------------------
score = silhouette_score(X_scaled, labels)
print("Silhouette Score:", score)

print("Cluster distribution:")
print(df["Cluster"].value_counts())

# -------------------------
# SAVE MODEL
# -------------------------
joblib.dump(kmeans, "kmeans_model.pkl")
joblib.dump(scaler, "scaler.pkl")

# Save clustered dataset for visualization
df.to_csv("clustered_customers.csv", index=False)

print("Model training complete and files saved 🚀")