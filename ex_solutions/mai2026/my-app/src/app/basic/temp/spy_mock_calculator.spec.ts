import {describe, it, expect, vi} from 'vitest';
import {Calculator} from "./calculator";

describe("Vitest spy Fundamentals", () => {

    it("should add two numbers", () => {
        const calculator = new Calculator();
        const result = calculator.add(2, 3);
        expect(result).toBe(5); //real object
    })

    it("shows how Vitest spies work", () => {
        const calculator = new Calculator();
        const spyAdd = vi.spyOn(calculator, "add");
        const resultAdd = calculator.add(2, 3);
        expect(resultAdd).toBe(5); //same behavior
        const resultMult = calculator.mult(4, 5);
        expect(resultMult).toBe(20); 
        expect(spyAdd).toHaveBeenCalledOnce();
        expect(spyAdd).toHaveBeenCalledWith(2, 3);
        const resultAdd2 = calculator.add(3, 3);
        expect(spyAdd).toHaveBeenCalledTimes(2);
        expect(spyAdd).toHaveBeenCalledWith(3, 3);
        spyAdd.mockClear(); //only reset recordind calls
        const resultAdd3 = calculator.add(4, 5);
        expect(spyAdd).toHaveBeenCalledOnce();
    })

    it("shows how Vitest mocking works", () => {
         const calculator = new Calculator();
        const mockAdd = vi.spyOn(calculator, "add")
            .mockReturnValue(5);
    
        const result = calculator.add(2, 3);       
        expect(result).toBe(5);
        // the result is always 5, due to mocking
        const result2a = calculator.add(5, 5);
        expect(mockAdd).toHaveBeenCalledTimes(2);
        expect(mockAdd).toHaveBeenCalledWith(5, 5);
        expect(result2a).toBe(5);
        mockAdd.mockImplementation((a:number,b:number)=>a-b)
        const result2b = calculator.add(8, 5);
        expect(result2b).toBe(3); //8-5=3
        mockAdd.mockReset(); //clear history of called and restore original/real code
        //mockAdd.mockRestore(); //clearReset() AND disconnect/desactivate link between calculator objet and mockAdd
        //mockXyz.mockRestore() or vi.resetAllMocks() is often called in beforeEach

        const result3 = calculator.add(5, 5);       
        expect(result3).toBe(10);
        expect(mockAdd).toHaveBeenCalledOnce(); //cannot be called after  mockAdd.mockRestore();
        

})

})

//ng test --include=**/spy_mock_calculator.spec.ts