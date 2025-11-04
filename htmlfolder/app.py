# --- STEP 1: Your database is now at the top (global) ---
# By placing it here, all functions below can read from it.
VEGETABLE_DB = {
    'carrot': 'Carrots are root vegetables, usually orange in color. They are a great source of Vitamin A, which is good for your eyesight.',
    'broccoli': 'Broccoli is a green vegetable from the cabbage family. It is rich in vitamins C and K and is often eaten steamed or raw.',
    'spinach': 'Spinach is a leafy green vegetable. It is packed with nutrients, including iron and Vitamin C. Popeye\'s favorite!',
    'tomato': 'Tomatoes are technically a fruit, but are most often used as a vegetable in cooking. They are a good source of Vitamin C and lycopene.',
    'potato': 'Potatoes are starchy tubers. They are very versatile and can be boiled, baked, fried, or mashed. They are a good source of potassium.'
}

# --- STEP 2: A simple function that just gets info ---
# This function doesn't have a loop or greetings.
# Its only job is to look up one item and print info.
def get_vegetable_info(vegetable_name):
    """
    Looks up a vegetable in the VEGETABLE_DB and prints its info.
    """
    # Clean the input to make sure it matches the dictionary keys
    name = vegetable_name.lower().strip()
    
    if name in VEGETABLE_DB:
        # If we find it, get the info
        info = VEGETABLE_DB[name]
        print(f"\n--- Info for {name.capitalize()} ---")
        print(info)
        print("---------------------------------")
    else:
        # If it's not in our database
        print(f"\nSorry, I have no information for '{name}'.")

# --- STEP 3: Your main program loop ---
# This is where the user "chooses" the vegetable.
def main_program():
    print("--------------------------------------------------")
    print("Welcome to the Vegetable Information Kiosk! 🥕🥦")
    print("Enter the name of a vegetable to get info.")
    print(f"Try: {', '.join(VEGETABLE_DB.keys())}") # Shows all keys
    print("Type 'quit' to exit.")
    print("--------------------------------------------------")

    while True:
        # The user "chooses" the vegetable by typing it here
        choice = input("\nEnter vegetable name: ")

        # Check for exit
        if choice.lower().strip() == 'quit':
            print("Goodbye! Have a great day.")
            break
        
        # This is the "automatic" part:
        # Immediately after the user gives input,
        # we call the function to get the info.
        get_vegetable_info(choice)
        
        print("\nEnter another vegetable, or type 'quit' to exit.")

# --- Run the main program ---
main_program()