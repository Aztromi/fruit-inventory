CREATE OR REPLACE PACKAGE fruit_pkg AS 

    PROCEDURE add_fruit(
    p_name IN VARCHAR2, 
    p_type IN VARCHAR2, 
    p_price IN DECIMAL, 
    p_stock IN NUMBER
    );
    
    PROCEDURE update_fruit(
    p_fruit_ID IN NUMBER, 
    p_name IN VARCHAR2, 
    p_type IN VARCHAR2, 
    p_price IN DECIMAL
    );
    
    PROCEDURE update_inventory(
    p_fruit_ID IN NUMBER, 
    p_stock IN NUMBER
    );
    
    FUNCTION get_fruits 
    RETURN SYS_REFCURSOR;
END fruit_pkg;


CREATE OR REPLACE PACKAGE BODY fruit_pkg AS 

    PROCEDURE add_fruit(
    p_name IN VARCHAR2, 
    p_type IN VARCHAR2, 
    p_price IN DECIMAL, 
    p_stock IN NUMBER
    ) AS
    v_fruit_id NUMBER;
    BEGIN
        INSERT INTO fruits (name, type, price) 
        VALUES (p_name, p_type, p_price)
        RETURNING fruit_id INTO v_fruit_id;
        
      INSERT INTO inventory (fruit_id, stock, last_update)
      VALUES (v_fruit_id,p_stock, SYSDATE);
    END add_fruit;
    
    PROCEDURE update_fruit(
    p_fruit_ID IN NUMBER, 
    p_name IN VARCHAR2, 
    p_type IN VARCHAR2, 
    p_price IN DECIMAL
    ) AS 
       BEGIN
        UPDATE fruits 
        SET name  = p_name, 
            type  = p_type, 
            price = p_price
        WHERE fruit_id = p_fruit_ID;
    END update_fruit;
    
    PROCEDURE update_inventory(
    p_fruit_ID IN NUMBER, 
    p_stock IN NUMBER
    ) AS 
    BEGIN
        UPDATE inventory 
        SET 
            stock = p_stock, 
            last_update = SYSDATE
        WHERE fruit_id = p_fruit_ID;
    END update_inventory;
FUNCTION get_fruits RETURN SYS_REFCURSOR IS v_cursor SYS_REFCURSOR;
BEGIN
OPEN v_cursor FOR SELECT f.fruit_ID, f.name,f.type, f.price, i.stock, i.last_update
FROM fruits f
JOIN inventory i ON f.fruit_id = i.fruit_id;
RETURN v_cursor;
END get_fruits;
END fruit_pkg;

