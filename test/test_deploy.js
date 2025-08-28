const { ethers } = require("hardhat");
const { assert } = require("chai");

describe("SimpleStorage",()=>{
let factory,simpleStorage;
beforeEach(async ()=>{
  factory=await ethers.getContractFactory("SimpleStorage");
  simpleStorage=await factory.deploy();
});

it("it should start with a number with 0",async ()=>{
      const curval= await simpleStorage.retrieve();
      const expVal="0";
      //assert
      //expect
       assert.equal(curval.toString(),expVal);
      // expect(currentNumber).to.equal(0);
    });

it("it should update when call store",async ()=>{
      const expVal="7";
      const tr=await simpleStorage.store(7);
      await tr.wait(1);
      const curval= await simpleStorage.retrieve();
      assert.equal(curval.toString(),expVal);
    });   
  

 it("it should add new person",async ()=>{
      const ap=await simpleStorage.addPerson("KAS",34);
      await ap.wait(1);
      expVal="34";
      const curVal=await simpleStorage.nameToFavoriteNumber("KAS");
      assert.equal(curVal.toString(),expVal);
    });      

});
